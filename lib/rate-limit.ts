/**
 * In-memory per-IP rate limiter, shared by the API routes.
 *
 * Extracted because `app/api/contact/route.ts` and `app/api/chat/route.ts` each
 * carried their own copy of this — identical `Bucket` type, identical client-IP
 * read, identical GC interval — which meant every fix had to be made twice.
 * Each caller still gets its own counter map and its own budget: a conversation
 * is many requests, a contact form is one, so sharing counters would let a chat
 * session lock a visitor out of the enquiry form.
 *
 * State is module-scoped, so it survives across requests on a single Node
 * process and resets on restart. **A multi-instance deploy needs Redis**: each
 * instance would enforce the limit independently, so the effective ceiling is
 * `max × instances`. That is a deliberate, documented trade for now.
 */

type Bucket = { count: number; resetAt: number };

export type RateLimitResult =
  | { allowed: true; remaining: number }
  | { allowed: false; retryAfterSec: number };

/**
 * Read a positive integer from the environment.
 *
 * `Number("20 messages")` is `NaN`, and `NaN` fails silently in both directions:
 * `count >= NaN` is always false, so a typo'd limit switches rate limiting off
 * altogether, and `setTimeout(fn, NaN)` fires immediately. Anything that is not
 * a finite positive number falls back to the default and says so once.
 */
export function envInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) {
    console.warn(`[env] ${name}="${raw}" is not a positive number; using ${fallback}.`);
    return fallback;
  }
  return n;
}

/**
 * Best-effort client IP.
 *
 * `x-forwarded-for` is client-supplied and trivially spoofed, so the *leftmost*
 * entry is the wrong one to key on — a script rotating it gets an unlimited
 * budget. Behind a proxy that appends (Vercel, Cloudflare, nginx), the value
 * added by the hop closest to us is the last entry, which a client cannot
 * forge. `TRUST_PROXY_HOPS` lets a deployment with more than one trusted hop
 * say so; the platform header is preferred where it exists because it is set
 * after any client value is discarded.
 */
export function clientIp(request: Request): string {
  const platform =
    request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip");
  if (platform) return platform.trim();

  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) {
    const hops = fwd
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);
    if (hops.length > 0) {
      const trusted = envInt("TRUST_PROXY_HOPS", 1);
      const index = Math.max(0, hops.length - trusted);
      return hops[index] ?? hops[hops.length - 1]!;
    }
  }
  return "unknown";
}

/**
 * Cross-site POST guard. Defence in depth, not a gate: a browser sends `Origin`
 * on cross-site POSTs, so this stops someone embedding our endpoints in their
 * own page. A script that omits the header still gets through — that is what
 * the rate limit is for.
 *
 * Compared against the configured canonical origin rather than the request's
 * own `Host` header: both sides of that comparison come from the client, so a
 * matching pair passed trivially, and a proxy that rewrites `Host` produced
 * spurious 403s. `Host` remains the fallback when no canonical origin is
 * configured, so a preview deployment on a generated hostname keeps working.
 */
export function isForeignOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const originHost = new URL(origin).host;
    const canonical = process.env.NEXT_PUBLIC_SITE_URL;
    if (canonical) {
      try {
        return originHost !== new URL(canonical).host;
      } catch {
        // Malformed canonical config: fall through to the Host comparison
        // rather than locking the endpoint.
      }
    }
    return originHost !== request.headers.get("host");
  } catch {
    return true;
  }
}

/**
 * Build an isolated limiter. Call once per route at module scope — each call
 * owns its own `Map` and its own GC timer.
 */
export function createRateLimiter({
  label,
  max,
  windowMs,
}: {
  /** Used in the GC log line only. */
  label: string;
  max: number;
  windowMs: number;
}) {
  const buckets = new Map<string, Bucket>();

  // Prune expired buckets so the Map cannot grow without bound. `unref` keeps
  // the timer from holding the process open; it is optional because the edge
  // runtime's `setInterval` does not implement it.
  setInterval(
    () => {
      const now = Date.now();
      for (const [ip, b] of buckets) {
        if (now >= b.resetAt) buckets.delete(ip);
      }
    },
    Math.max(windowMs, 60_000),
  ).unref?.();

  void label;

  return {
    max,
    windowMs,
    check(ip: string): RateLimitResult {
      const now = Date.now();
      const bucket = buckets.get(ip);
      if (!bucket || now >= bucket.resetAt) {
        buckets.set(ip, { count: 1, resetAt: now + windowMs });
        return { allowed: true, remaining: max - 1 };
      }
      if (bucket.count >= max) {
        return {
          allowed: false,
          retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000),
        };
      }
      bucket.count += 1;
      return { allowed: true, remaining: max - bucket.count };
    },
  };
}
