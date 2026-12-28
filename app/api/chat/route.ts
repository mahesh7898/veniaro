import { NextResponse } from "next/server";
import {
  chatRequestSchema,
  normaliseAgentReply,
  trimHistory,
} from "@/lib/chat";
import { clientIp, createRateLimiter, envInt, isForeignOrigin } from "@/lib/rate-limit";

export const runtime = "nodejs";

/**
 * Veniaro AI endpoint.
 *
 * A thin, validated proxy in front of the agent backend (an n8n workflow
 * today). The browser never learns the webhook URL, never holds the shared
 * secret, and never sends a field this route does not explicitly forward —
 * which matters more than usual here, because everything forwarded ends up
 * inside a prompt.
 *
 * Required env:
 *   - N8N_CHAT_WEBHOOK_URL     Production webhook URL of the chat workflow.
 *
 * Optional:
 *   - N8N_CHAT_WEBHOOK_TOKEN   Shared secret; sent as `Authorization: Bearer …`
 *                              and as `X-Veniaro-Token`. Set the matching check
 *                              in n8n so the webhook is not world-callable.
 *   - CHAT_TIMEOUT_MS                  (default 25000)
 *   - CHAT_RATE_LIMIT_MAX              (default 20 messages per window per IP)
 *   - CHAT_RATE_LIMIT_WINDOW_MIN       (default 10)
 *
 * NOT implemented, on purpose, and worth knowing before this goes live:
 * there is no bot challenge on the first message. Rate limiting below is
 * per-IP and per-process, so a serverless deploy with many instances weakens
 * it proportionally. If the agent's inference is billed per call, gate the
 * first message with Turnstile (the key pair already exists for the contact
 * form) or move the counter to Redis.
 */

// ---------------------------------------------------------------------------
// Rate limiter — see lib/rate-limit.ts. Own counters and own budget: a real
// conversation is many requests, a contact form is one, so sharing a counter
// would let a chat session lock the visitor out of the enquiry form.
// ---------------------------------------------------------------------------
const limiter = createRateLimiter({
  label: "chat",
  max: envInt("CHAT_RATE_LIMIT_MAX", 20),
  windowMs: envInt("CHAT_RATE_LIMIT_WINDOW_MIN", 10) * 60_000,
});
const RL_MAX = limiter.max;

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

/** Explicit 405 so uptime monitors get a clear answer rather than a 404. */
export function GET() {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "POST" },
  });
}

export async function POST(request: Request) {
  // Read env per request so a rotated webhook needs no redeploy.
  const webhookUrl = process.env.N8N_CHAT_WEBHOOK_URL;
  const webhookToken = process.env.N8N_CHAT_WEBHOOK_TOKEN;

  if (!webhookUrl) {
    // 503 with a plain-language reason: the UI shows a human fallback for this
    // case rather than pretending the assistant is thinking.
    return NextResponse.json(
      { error: "Veniaro AI is not connected yet.", code: "not_configured" },
      { status: 503 },
    );
  }

  if (isForeignOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = clientIp(request);
  const rl = limiter.check(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: `Too many messages. Try again in ${Math.max(
          1,
          Math.ceil(rl.retryAfterSec / 60),
        )} min.`,
        code: "rate_limited",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rl.retryAfterSec),
          "X-RateLimit-Limit": String(RL_MAX),
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Validation failed",
        code: "invalid_request",
      },
      { status: 422 },
    );
  }

  const { sessionId, message, history, path } = parsed.data;

  // Exactly what the agent receives. Built field by field rather than spread
  // from `parsed.data`, so adding a field to the schema can never silently
  // start forwarding it.
  const upstreamBody = {
    sessionId,
    message,
    history: trimHistory(history),
    context: {
      path: path ?? null,
      source: "website",
      // Useful for triage in n8n, and cheap to send.
      receivedAt: new Date().toISOString(),
    },
  };

  const timeoutMs = envInt("CHAT_TIMEOUT_MS", 25_000);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(webhookToken
          ? {
              Authorization: `Bearer ${webhookToken}`,
              "X-Veniaro-Token": webhookToken,
            }
          : {}),
      },
      body: JSON.stringify(upstreamBody),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!upstream.ok) {
      // Log the status, return a generic message: upstream bodies can carry
      // workflow internals we do not want on the client.
      console.error(`[chat] upstream responded ${upstream.status}`);
      return NextResponse.json(
        { error: "Veniaro AI is unavailable right now.", code: "upstream_error" },
        { status: 502 },
      );
    }

    // n8n can answer with JSON or with text/plain depending on how the
    // Respond node is set up. Try JSON, fall back to the raw body.
    const raw = await upstream.text();
    let payload: unknown = raw;
    try {
      payload = JSON.parse(raw) as unknown;
    } catch {
      /* keep the string */
    }

    const normalised = normaliseAgentReply(payload);
    if (!normalised) {
      // Covers both "no text at all" and "a 200 carrying an error envelope".
      // Log the raw body — bounded — because this is the only place a workflow
      // author can see why their reply was rejected. It is never forwarded.
      console.error(
        "[chat] upstream returned no usable reply:",
        raw.slice(0, 500),
      );
      return NextResponse.json(
        { error: "Veniaro AI did not answer.", code: "empty_reply" },
        { status: 502 },
      );
    }

    return NextResponse.json(normalised, {
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Limit": String(RL_MAX),
        "X-RateLimit-Remaining": String(rl.remaining),
      },
    });
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    if (aborted) {
      console.error(`[chat] upstream timed out after ${timeoutMs}ms`);
      return NextResponse.json(
        { error: "That took too long. Try again.", code: "timeout" },
        { status: 504 },
      );
    }
    console.error("[chat] unexpected error:", err);
    return NextResponse.json(
      { error: "Veniaro AI is unavailable right now.", code: "unknown" },
      { status: 500 },
    );
  } finally {
    clearTimeout(timer);
  }
}
