# Veniaro

Marketing site for **Veniaro** — websites, applications and AI systems.

The current design language is "Paper & Press": a warm paper canvas with hard
black rules, zero-radius blocks, offset shadows with no blur, editorial display
type against utility mono, and motion used only to explain a change. Everything
under `app/(site)/` and `components/v2/` belongs to it.

`app/(legacy)/` is the previous dark-canvas site, kept only so the two can be
compared side by side. It is scheduled for deletion, along with the component
directories and dependencies that exist solely to serve it — see the bottom of
this file.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript (strict) |
| Package manager | pnpm |
| Styling | Tailwind CSS v4, CSS-first `@theme inline` (no `tailwind.config`) |
| Animation | Framer Motion via `LazyMotion` (`m.*`, never `motion.*`) |
| UI primitives | Radix UI (Dialog, Accordion, Slot) |
| Forms | zod (shared client/server schema) + Cloudflare Turnstile |
| Email | Resend |
| Utilities | clsx + tailwind-merge, class-variance-authority |

## Getting started

```bash
pnpm install
cp .env.example .env   # NEXT_PUBLIC_SITE_URL, contact + chat vars
pnpm dev               # http://localhost:3000
pnpm build && pnpm start
pnpm typecheck         # tsc --noEmit
pnpm lint
```

## Architecture

```
app/
  (site)/         V2 routes: /, /websites, /applications, /ai-automation, /contact
  (legacy)/       previous dark site, pending removal
  api/            chat + contact route handlers
  globals.css     token → Tailwind mapping
  robots.ts sitemap.ts opengraph-image.tsx icon.tsx apple-icon.tsx
components/
  v2/             the V2 component library — the only one to build on
  sections/ layout/ primitives/ ui/ motion/ cursor/ forms/   legacy-only, pending removal
  providers/      theme + Lenis, mounted from the root layout
constants/        every string of marketing copy, one file per route
hooks/            use-chat, use-media-query, use-scroll-state, use-lock-body
lib/              chat, rate-limit, seo, validation, utils, motion
styles/
  tokens.css      legacy --vn-* tokens
  brutal.css      V2 --vb-* tokens, type scale and utility classes
public/           images, video + generated posters, audio, favicons
```

### Principles

- **Server Components by default.** `"use client"` is limited to the leaves that
  need it: header, mobile nav, chat, forms, reveals, the flow diagram, the video
  and audio frames.
- **Tokens are the design system.** `styles/brutal.css` owns every V2 value —
  colour, type step, border width, shadow, duration, easing — and `app/globals.css`
  maps them into Tailwind. Components do not invent values.
- **Copy is data.** Sections read from `constants/`, so wording changes never
  touch markup, and the same structures can move to a CMS later.
- **Motion is purposeful and optional.** Reveals are one shared component;
  `prefers-reduced-motion` and no-JS are both handled in CSS, so content is never
  left invisible waiting for a script.
- **Nothing is claimed that is not true.** No invented clients, metrics,
  testimonials or case studies. Where proof does not exist yet the layout carries
  an honest placeholder instead.

## Accessibility

- Semantic landmarks, one `h1` per route, ordered headings, skip link.
- Radix owns dialog focus trapping and the body scroll lock.
- Visible `:focus-visible` rings; interactive targets sized for touch.
- The flow diagram is a real tablist (arrow keys, roving tabindex); the chat
  transcript is a focusable `role="log"`; form success moves focus and announces.
- `prefers-reduced-motion` removes transforms and forces reveals visible.

Two Level A gaps remain, both waiting on content rather than code. Captions:
`VideoAsset` takes an optional `captions` path and `VideoFrame` renders a
`<track kind="captions" default>` as soon as one is set, so the work is dropping
three `.vtt` files into `public/Video/` and pointing `constants/media.ts` at
them. Nothing is emitted while the field is undefined, because a broken `track`
src is worse than an absent one. The AI voice sample still needs a transcript,
and that one needs a visible disclosure built alongside it.

## SEO

- Per-route metadata through `lib/seo.ts`; canonicals, OG and Twitter cards.
  Descriptions are kept under ~155 characters, because each one is
  simultaneously the SERP snippet, the OG/Twitter description and the
  `Service.description` in schema.
- `app/opengraph-image.tsx` renders the default social image; a route that sets
  `openGraph.images` explicitly overrides it. The same precedence rule is why
  `app/icon.tsx` and `app/apple-icon.tsx` are dead: `buildMetadata` always sets
  `metadata.icons`, and Next only falls back to the file convention when it is
  absent. They also still draw the pre-V2 mark, so do not simply re-enable them.
- `robots.ts`, `sitemap.ts` (the five real routes; `/legacy-home` is noindexed
  and deliberately absent), and JSON-LD for `Organization`, `WebSite`,
  `LocalBusiness`, a services `OfferCatalog`, plus per-route `WebPage`,
  `Service`, `ContactPage`, `BreadcrumbList` and `FAQPage`. No rating or review
  markup — there is nothing verified to put in it.

## Security headers

`next.config.ts` sets the CSP, HSTS, `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` for every route.

The CSP is built from `NODE_ENV`: dev adds `'unsafe-eval'` and `ws:`/`wss:` for
HMR, production adds `upgrade-insecure-requests`. Read the caveat before
trusting it — `script-src` keeps `'unsafe-inline'`, because Next injects an
inline bootstrap and inline flight data on every page and next-themes writes a
pre-hydration script, so locking scripts down means per-request nonces threaded
through middleware. It is therefore **not** a defence against XSS in our own
markup; what it buys is that no unnamed third-party origin can load a script,
style, font, frame or image, plus the `object-src 'none'`, `base-uri`,
`form-action` and `frame-ancestors` locks.

Named origins, all of which need to stay until the reason for them goes away:
`challenges.cloudflare.com` (Turnstile's script and its challenge iframe),
`api.fontshare.com` + `cdn.fontshare.com` (the legacy General Sans stylesheet),
and `cal.com` + `app.cal.com` (the Cal booking iframe in
`components/sections/schedule.tsx`, live on `/legacy-home`). Everything except
Turnstile is deleted with the legacy tree.

One deployment note: `isForeignOrigin` in `lib/rate-limit.ts` compares hosts
exactly, so `www.` is a foreign origin to a bare-apex canonical. Keep www as a
301 redirect rather than serving it, or POSTs to `/api/chat` and `/api/contact`
from www will 403.

## Veniaro AI (chat)

The assistant is a thin UI over an n8n agent workflow. Nothing about the backend
is in the browser: `components/v2/veniaro-ai.tsx` renders state,
`hooks/use-chat.ts` is the only client module that knows an endpoint exists, and
`app/api/chat/route.ts` is the only thing that knows the webhook URL.

Env (see `.env.example`): `N8N_CHAT_WEBHOOK_URL` (required — without it the panel
says the assistant is not connected and offers WhatsApp/email rather than faking
a reply), `N8N_CHAT_WEBHOOK_TOKEN`, `CHAT_TIMEOUT_MS`, `CHAT_RATE_LIMIT_MAX`,
`CHAT_RATE_LIMIT_WINDOW_MIN`, and `NEXT_PUBLIC_CHAT_ENABLED=false` to hide the
surface entirely.

What the route POSTs to n8n:

```jsonc
{
  "sessionId": "hex",                    // per-tab; use as the agent's memory key
  "message": "user text",                // trimmed, ≤1200 chars
  "history": [{ "role": "user", "content": "…" }],  // last 12 turns
  "context": { "path": "/websites", "source": "website", "receivedAt": "ISO" }
}
```

What it accepts back: any JSON containing the answer under `reply`, `output`,
`text`, `message`, `answer`, `response` or `content` (arrays and `{json: …}`
item wrappers are unwrapped), or a bare text body. A payload that looks like an
error envelope — `error`, `stack`, `hint`, `success: false` — is rejected rather
than rendered as the assistant's answer. Optional `suggestions: []` renders as
follow-up chips. See `normaliseAgentReply` in `lib/chat.ts`: it is the one place
a different backend needs to be taught a new shape.

## API routes

Both handlers validate server-side, reject cross-site POSTs by `Origin`, and
rate-limit per IP through `lib/rate-limit.ts` — separate counters, separate
budgets, because a conversation is many requests and an enquiry is one.

`/api/contact` needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and
`CONTACT_FROM_EMAIL` (on a Resend-verified domain), and verifies Turnstile
whenever `TURNSTILE_SECRET_KEY` is set — failing closed if the token is missing
or rejected.

Rate limiting is in-memory, so it is per-process: on a multi-instance deploy the
effective ceiling is `max × instances`, and the counter should move to Redis.
There is also no bot challenge on the first chat message — if agent inference is
billed per call, gate it with the Turnstile keys the contact form already uses.

## Before launch

- Settle the canonical domain. `SITE.url` falls back to `veniaro.com` while
  `SITE.email` is `veniaro.in`, so the structured data currently publishes a
  `.com` site with a `.in` mailbox. Setting `NEXT_PUBLIC_SITE_URL` is the single
  place the decision lands: it flows into canonicals, the sitemap, robots `host`,
  every JSON-LD `@id`, the OG card's footer, and the sender-domain warning in
  `/api/contact`. The one remaining hardcoded `.com` is the error fallback string
  in `components/forms/contact-form.tsx`, which is deleted with the legacy tree.
- Confirm the two remaining `Organization` facts: `foundingDate` and `areaServed`.
- Add video captions and a voice-sample transcript (see Accessibility).
- Revoke the GitHub token that was sitting in `.claude/settings.local.json`.
  The directory is gitignored now, so it can no longer be committed by accident,
  but ignoring a file does not un-leak a token.
- `git rm --cached dev-output.log` — it was committed before the ignore rule
  existed.
- Compare `/` against `/legacy-home`, then delete the legacy tree in one commit:
  `app/(legacy)/`, `components/{sections,layout,primitives,ui,motion,cursor,forms}/`,
  `lib/{css,icons,gsap,faq-jsonld}.ts`, `constants/content.ts`,
  `hooks/use-lock-body.ts`, `app/icon.tsx`, `app/apple-icon.tsx`, the unused
  `WorkCard` and `Rule`, `styles/tokens.css` and the `--vn-*` base rules, and the
  `gsap`, `lucide-react`, `react-intersection-observer` and `next-themes`
  dependencies. In the same commit: drop `optimizePackageImports: ["lucide-react"]`
  from `next.config.ts` along with the Fontshare and Cal origins in the CSP, trim
  `hooks/use-media-query.ts` to `useMediaQuery` + `usePrefersReducedMotion`, and
  cut `lib/motion.ts` back to `EASE_SNAP` + `EASE_OUT`.
- `pnpm build`, `pnpm typecheck` and `pnpm lint` on a real machine. Expect a
  clean typecheck. A Linux checkout reports four errors — three in
  `components/providers/*` ("`children` does not exist on `ThemeProviderProps`")
  and one in `components/forms/contact-form.tsx(143)` ("`token` implicitly has an
  `any` type") — and all four are the same artifact: pnpm links peer
  dependencies as junctions that are unreadable there, so `next-themes` and
  `@marsidev/react-turnstile` cannot resolve `react` inside their own `.d.ts`
  files. `skipLibCheck` hides the cause while the consequence leaks out —
  `extends React.PropsWithChildren` collapses, and `import("react")
  .ForwardRefExoticComponent` degrades `Turnstile`'s props so its callback
  parameter stops being contextually typed. Both were proved by re-testing the
  unmodified declaration files somewhere `react` is reachable. None of the four
  files needs a change.
