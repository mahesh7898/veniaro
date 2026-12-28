import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/** Turnstile serves its script from here and renders its challenge in an iframe. */
const TURNSTILE = "https://challenges.cloudflare.com";

/**
 * Content-Security-Policy.
 *
 * Built as a list so each decision can carry its reason. Two honest caveats
 * before reading it:
 *
 * 1. `script-src` keeps `'unsafe-inline'`. Next injects an inline bootstrap and
 *    inline flight data on every page, and next-themes writes its own
 *    pre-hydration script; locking those down means generating a nonce per
 *    request in middleware and threading it through, which is a real change to
 *    how the app renders rather than a header edit. So this policy is not a
 *    defence against XSS in our own markup — what it does buy is that no
 *    third-party origin we did not name can load a script, a style, a font, a
 *    frame or an image, plus the `object-src`/`base-uri`/`form-action` locks,
 *    which are the cheap wins.
 * 2. Dev needs `'unsafe-eval'` and a websocket for HMR. Both are added only
 *    when NODE_ENV is not production, so `pnpm dev` behaves and the deployed
 *    policy stays tight.
 */
const csp = [
  "default-src 'self'",
  // See caveat 1. `'unsafe-eval'` is dev-only (webpack/Turbopack HMR).
  `script-src 'self' 'unsafe-inline' ${TURNSTILE}${isDev ? " 'unsafe-eval'" : ""}`,
  // Tailwind ships as a stylesheet, but next/font injects a <style> block and
  // framer-motion writes inline styles, so inline styles cannot be dropped.
  // api.fontshare.com is the legacy dark route's General Sans stylesheet — it
  // goes away with app/(legacy)/, and so does this entry.
  "style-src 'self' 'unsafe-inline' https://api.fontshare.com",
  "font-src 'self' data: https://cdn.fontshare.com https://api.fontshare.com",
  // `data:` covers next/image blur placeholders; `blob:` covers object URLs.
  "img-src 'self' data: blob:",
  "media-src 'self'",
  // The chat panel talks to our own /api/chat and nothing else. `ws:`/`wss:`
  // are the dev HMR socket.
  `connect-src 'self' ${TURNSTILE}${isDev ? " ws: wss:" : ""}`,
  // Turnstile's challenge, plus the Cal.com booking iframe on the legacy dark
  // page — which is still reachable at /legacy-home for the side-by-side
  // comparison, so blocking it here would break a page that has to keep
  // working until it is deleted. Both Cal entries go with app/(legacy)/.
  `frame-src ${TURNSTILE} https://cal.com https://app.cal.com`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Same intent as the X-Frame-Options header below, for browsers that prefer
  // the CSP directive. Both are kept: the header is the older, wider net.
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
