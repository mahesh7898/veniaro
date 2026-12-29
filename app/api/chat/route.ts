import { isIP } from "node:net";
import { knowledge, systemPrompt } from "@/lib/assistant/knowledge";
import { receiptSchema, replySchema, requestSchema } from "@/lib/assistant/schema";
import type { ChatReply } from "@/lib/assistant/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function configuration() {
  const dev = process.env.NODE_ENV === "development";
  if (dev && process.env.N8N_CHAT_MOCK === "true") return { mode: "mock" } as const;

  const secret = process.env.N8N_WEBHOOK_SECRET?.trim();
  const rawUrl = process.env.N8N_CHAT_WEBHOOK_URL?.trim();
  if (secret && rawUrl && URL.canParse(rawUrl)) {
    const url = new URL(rawUrl);
    const local = dev && url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if ((url.protocol === "https:" || local) && !url.username && !url.password && !url.hash) {
      return { mode: "configured", url, secret } as const;
    }
  }
  return { mode: "unavailable" } as const;
}

function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export function GET() {
  return json({ mode: configuration().mode });
}

// Bounded per-process buckets. Only accept the client IP from a trusted ingress.
const buckets = new Map<string, { count: number; until: number }>();

function limit(request: Request, lead = false) {
  const forwarded = process.env.VERCEL === "1" || process.env.CHAT_TRUST_PROXY === "true";
  const ip = forwarded ? request.headers.get("x-forwarded-for")?.split(",")[0].trim() : undefined;
  const key = (lead ? "lead:" : "all:") + (ip && isIP(ip) ? ip : "shared");
  const now = Date.now();
  let bucket = buckets.get(key);
  if (!bucket || bucket.until <= now) {
    if (buckets.size >= 10_000) {
      for (const [id, value] of buckets) if (value.until <= now) buckets.delete(id);
      if (buckets.size >= 10_000) return json({ error: "Please try again later." }, 429);
    }
    bucket = { count: 0, until: now + (lead ? 600_000 : 60_000) };
    buckets.set(key, bucket);
  }
  if (++bucket.count > (lead ? 5 : 20)) {
    return json({ error: "Too many requests. Please try again later." }, 429, {
      "Retry-After": String(Math.ceil((bucket.until - now) / 1000)),
    });
  }
}

// Bound the bytes actually read, including chunked requests and compressed responses.
async function readJson(source: Request | Response): Promise<unknown> {
  const reader = source.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 32_768) throw new RangeError();
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    void reader.cancel().catch(() => {});
  }
}

// Keep obvious contact details out of the model, including prior chat turns.
function redact(text: string) {
  return text.replace(/[^\s@]+@[^\s@]+/g, "[email]").replace(/\+?\d[\d ().-]{5,28}\d/g, "[phone]");
}

function demo(message: string): ChatReply {
  const match = knowledge.services.find(({ id, name }) =>
    message.toLowerCase().includes(name.split(" ")[0].toLowerCase()) || message.toLowerCase().includes(id),
  );
  return {
    message: match
      ? `${match.description} What should your customers be able to do first?`
      : "Veniaro builds websites, mobile apps and AI automations. Which would you like to explore?",
    recommendedServices: match ? [match.id] : ["websites", "apps", "automation"],
    actions: ["quote", "team"],
    robotState: "speaking",
  };
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return json({ error: "Use the Veniaro site to chat." }, 403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ error: "Please send JSON." }, 415);
  }

  const limited = limit(request);
  if (limited) return limited;
  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return json({ error: "Invalid request body." }, error instanceof RangeError ? 413 : 400);
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Check your message or project details." }, 422);
  const input = parsed.data;
  if (input.kind === "lead") {
    const leadLimit = limit(request, true);
    if (leadLimit) return leadLimit;
  }

  const config = configuration();
  if (config.mode === "unavailable") return json({ error: "Chat is unavailable. Please contact the team." }, 503);
  if (config.mode === "mock") {
    return json(input.kind === "lead" ? { simulated: true } : demo(input.message));
  }

  const payload = input.kind === "lead" ? input : {
    ...input,
    message: redact(input.message),
    context: input.context.map(({ role, content }) => ({ role, content: redact(content) })),
    systemPrompt,
    knowledge,
  };
  const timeout = AbortSignal.timeout(15_000);
  const failure = input.kind === "lead"
    ? "We couldn’t confirm delivery. Retry or contact our team."
    : "The assistant couldn’t reply. Please try again.";
  try {
    const upstream = await fetch(config.url, {
      method: "POST",
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.any([request.signal, timeout]),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.secret}`,
        ...(input.kind === "lead" ? { "Idempotency-Key": input.requestId } : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!upstream.ok) {
      void upstream.body?.cancel().catch(() => {});
      return json({ error: failure }, 502);
    }
    const data = await readJson(upstream);
    if (input.kind === "lead") {
      const receipt = receiptSchema.safeParse(data);
      if (receipt.success && receipt.data.requestId === input.requestId) return json({ submitted: true });
    } else {
      const reply = replySchema.safeParse(data);
      if (reply.success) return json(reply.data);
    }
    return json({ error: failure }, 502);
  } catch {
    // Avoid logging the webhook URL, auth header, upstream content or visitor data.
    return json({ error: failure }, timeout.aborted ? 504 : 502);
  }
}
