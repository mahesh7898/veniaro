import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/constants/site";
import { clientIp, createRateLimiter, envInt, isForeignOrigin } from "@/lib/rate-limit";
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
    // Real domain: warn if it isn't the site's own. Reminder, not blocker.
    //
    // Derived from `SITE.url` rather than the hardcoded `veniaro.com` this used
    // to test: the canonical domain is still undecided (the site publishes
    // veniaro.com while the published mailbox is on veniaro.in), and a warning
    // that asserts the wrong domain is worse than no warning — it fires on a
    // correctly configured sender and stays silent on a wrong one.
    const siteHost = new URL(SITE.url).hostname.replace(/^www\./, "");
    const senderHost = fromAddr.split("@").pop()?.toLowerCase() ?? "";
    const isOwnDomain =
      senderHost === siteHost || senderHost.endsWith(`.${siteHost}`);
    if (!isOwnDomain) {
      console.warn(
        `[contact] CONTACT_FROM_EMAIL=${fromEmail} is not on ${siteHost}. ` +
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
// Rate limiter — see lib/rate-limit.ts for the trade-offs. Own counters, own
// budget: a contact form is one request, so it gets a much tighter ceiling than
// the chat endpoint.
// ---------------------------------------------------------------------------
const limiter = createRateLimiter({
  label: "contact",
  max: envInt("CONTACT_RATE_LIMIT_MAX", 5),
  windowMs: envInt("CONTACT_RATE_LIMIT_WINDOW_MIN", 10) * 60_000,
});
const RL_MAX = limiter.max;

// ---------------------------------------------------------------------------
// Turnstile verification
// ---------------------------------------------------------------------------
type TurnstileResult = { success: boolean; "error-codes"?: string[] };

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  // Dev escape hatch only. Without the NODE_ENV guard, one stray env var in the
  // production project silently removes the only bot gate on the email
  // endpoint, and nothing in the response or the logs would say so.
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.TURNSTILE_SKIP?.toLowerCase() === "true"
  ) {
    return true;
  }
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false; // fail closed if configured but missing secret
  if (!token) return false;

  // siteverify sits in front of the mail send, so a hung request would hold the
  // handler open until the platform kills it. Bounded, and failing closed.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
        signal: controller.signal,
      },
    );
    const data = (await res.json()) as TurnstileResult;
    return Boolean(data.success);
  } catch (err) {
    console.error("[contact] turnstile verify failed:", err);
    // Fail closed — better to inconvenience a real user than let bots through.
    return false;
  } finally {
    clearTimeout(timer);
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

  // 1) Rate limit. The same cross-site guard the chat route uses — this is the
  //    endpoint that spends money, so it should not be the laxer of the two.
  if (isForeignOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const ip = clientIp(request);
  const rl = limiter.check(ip);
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

  // 4) Turnstile. Gated on the *server* secret, not on
  //    NEXT_PUBLIC_TURNSTILE_SITE_KEY: that value is inlined into the client
  //    bundle at build time, so the widget renders from the baked-in key even
  //    in a deployment where the variable is absent from the running server
  //    process — and this check would then skip verification entirely and
  //    accept every submission. `verifyTurnstile` already fails closed when
  //    the secret is set but the token is missing or rejected.
  //
  //    Read straight off `parsed.data` — `cf-turnstile-response` is declared in
  //    `contactSchema`, so zod keeps it and types it `string | undefined`. The
  //    `as Record<string, string>` cast this used to go through was both
  //    unnecessary and a lie about optionality.
  const turnstileToken = parsed.data["cf-turnstile-response"];
  if (process.env.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(turnstileToken, ip);
    if (!ok) {
      return NextResponse.json(
        { error: "Spam check failed. Please retry." },
        { status: 403 },
      );
    }
  }

  const { email, phone, interest, message } = parsed.data;
  // Strip CR/LF before the value reaches a mail header. Zod bounds the length;
  // it does not stop a newline, and `name` is interpolated into `subject`.
  const name = parsed.data.name.replace(/[\r\n]+/g, " ").trim();
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: interest
        ? `New enquiry from ${name} — ${interest}`
        : `New enquiry from ${name}`,
      text: [
        `Name:     ${name}`,
        `Email:    ${email}`,
        `Phone:    ${phone || "—"}`,
        `Interest: ${interest ?? "—"}`,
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