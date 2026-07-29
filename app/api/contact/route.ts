import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

// ---------------------------------------------------------------------------
// Startup sanity checks (non-throwing — they only console.error so a brief
// misconfiguration doesn't crash the route at import time).
// ---------------------------------------------------------------------------
{
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  // extract the bit inside angle brackets, if present: "Name <addr@x>" → "x"
  const fromAddr = fromEmail?.match(/<([^>]+)>/)?.[1] ?? fromEmail;
  if (fromAddr && /@(?!resend\.dev$)/.test(fromAddr)) {
    // Real domain: warn if it doesn't end with veniaro.com. Reminder, not blocker.
    const isVeniaro = /@veniaro\.com$/i.test(fromAddr);
    if (!isVeniaro) {
      console.warn(
        `[contact] CONTACT_FROM_EMAIL=${fromEmail} is not on veniaro.com. ` +
          `Resend will reject the send unless the domain is verified in the Resend dashboard.`,
      );
    }
  }
}

/**
 * Contact endpoint. Validates server-side, applies per-IP rate limiting,
 * rejects honeypot hits, verifies Cloudflare Turnstile, then delivers via Resend.
 *
 * Required env vars:
 *   - RESEND_API_KEY         (server-only; never expose to the client)
 *   - CONTACT_TO_EMAIL       (inbox that receives submissions)
 *   - CONTACT_FROM_EMAIL     (sender; must be on a Resend-verified domain)
 *
 * Optional:
 *   - TURNSTILE_SECRET_KEY   (server secret — paired with NEXT_PUBLIC_TURNSTILE_SITE_KEY)
 *   - TURNSTILE_SKIP=true    (skip verification — dev/CI fallback)
 *   - CONTACT_RATE_LIMIT_MAX / CONTACT_RATE_LIMIT_WINDOW_MIN (defaults: 5 / 10)
 */

// ---------------------------------------------------------------------------
// Rate limiter (in-memory, per-process)
// ---------------------------------------------------------------------------
// Token-bucket style: each IP gets N submissions per WINDOW. State lives in
// module scope, so it persists across requests on a single Node process but
// resets on restart. For Veniaro's single-region deploy this is fine — at
// the scale that matters, you'd migrate to Upstash Redis. Stamp the comment
// so the next maintainer doesn't have to re-derive it.
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

const RL_MAX = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5);
const RL_WINDOW_MS =
  Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MIN ?? 10) * 60_1000;

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real;
  return "unknown";
}

function checkRateLimit(ip: string):
  | { allowed: true; remaining: number }
  | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + RL_WINDOW_MS });
    return { allowed: true, remaining: RL_MAX - 1 };
  }
  if (bucket.count >= RL_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }
  bucket.count += 1;
  return { allowed: true, remaining: RL_MAX - bucket.count };
}

// Periodic GC: prune empty buckets every 15min so the Map doesn't grow forever.
setInterval(() => {
  const now = Date.now();
  for (const [ip, b] of buckets) {
    if (now >= b.resetAt) buckets.delete(ip);
  }
}, 15 * 60_1000).unref?.();

// ---------------------------------------------------------------------------
// Turnstile verification
// ---------------------------------------------------------------------------
type TurnstileResult = { success: boolean; "error-codes"?: string[] };

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  if (process.env.TURNSTILE_SKIP?.toLowerCase() === "true") return true;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false; // fail closed if configured but missing secret
  if (!token) return false;

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      },
    );
    const data = (await res.json()) as TurnstileResult;
    return Boolean(data.success);
  } catch (err) {
    console.error("[contact] turnstile verify failed:", err);
    // Fail closed — better to inconvenience a real user than let bots through.
    return false;
  }
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

/** GET is unsupported — be explicit so monitors/health checks don't 404. */
export function GET() {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "POST" },
  });
}

export async function POST(request: Request) {
  // Read env at request-time so rotations don't need a redeploy.
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 },
    );
  }

  // 1) Rate limit
  const ip = clientIp(request);
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${Math.ceil(rl.retryAfterSec / 60)} min.` },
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

  // 2) Parse + validate
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // 3) Honeypot — silently accept without processing.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  // 4) Turnstile (only enforced when the form actually supplied a key).
  const data = parsed.data as Record<string, string>;
  const turnstileToken = data["cf-turnstile-response"];
  const siteKeySet = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (siteKeySet) {
    const ok = await verifyTurnstile(turnstileToken, ip);
    if (!ok) {
      return NextResponse.json(
        { error: "Spam check failed. Please retry." },
        { status: 403 },
      );
    }
  }

  const { name, email, phone, message } = parsed.data;
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `New enquiry from ${name}`,
      text: [
        `Name:    ${name}`,
        `Email:   ${email}`,
        `Phone:   ${phone ?? "—"}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] resend error:", error);
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }

    return NextResponse.json(
      { ok: true },
      {
        headers: {
          "X-RateLimit-Limit": String(RL_MAX),
          "X-RateLimit-Remaining": String(rl.remaining),
        },
      },
    );
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return NextResponse.json({ error: "Delivery failed" }, { status: 500 });
  }
}