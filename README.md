# Veniaro

Production-grade marketing site for **Veniaro**, a premium product studio.
Built with an editorial-tech design language: calm ink canvas, one chaptered
accent per section, serif display + utility mono, and restrained motion.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) + design tokens |
| Animation | Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | React Three Fiber + drei (hero accent) |
| UI primitives | shadcn/ui pattern on Radix UI |
| Icons | Lucide |
| Utilities | clsx + tailwind-merge, next-themes, react-intersection-observer, zod |

## Getting started

```bash
npm install          # or pnpm install
cp .env.example .env  # set NEXT_PUBLIC_SITE_URL etc.
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck    # tsc --noEmit
npm run lint
```

> React 19 + R3F v9: if your installer is strict about peers, use
> `npm install --legacy-peer-deps`.

## Architecture

```
app/            Routes, layout, metadata, API, robots/sitemap/OG
components/
  ui/           shadcn/Radix primitives (Button, Accordion, Input)
  primitives/   Design-system atoms (Section, Card, Slab, Chip, MediaFrame)
  layout/       Header, Footer, MobileNav, wordmark
  sections/     One file per page section (Hero, Work, FAQ, …)
  motion/       Reveal, Stagger, Magnetic wrappers
  cursor/       Custom cursor
  three/        R3F hero scene
  providers/    Theme + Lenis + Cursor composition
constants/      Site config, nav, and all marketing copy (CMS-ready)
hooks/          Media query, scroll state, body lock
lib/            utils (cn), motion config, gsap, seo, validation, icons
styles/         Design tokens (single source of truth)
public/         Static assets
```

### Principles

- **Server Components by default.** Only animation/interaction leaves opt into
  `"use client"` (header, sections with motion, form, providers, R3F).
- **Single source of truth for design.** `styles/tokens.css` defines every
  color/radius/motion var; `app/globals.css` maps them to Tailwind utilities.
- **Content is data.** All copy lives in `constants/` so sections stay
  presentational and can move to a CMS without markup changes.
- **Motion is layered, not stacked.** Lenis owns scroll; GSAP is reserved for
  scrubbed timelines; Framer handles component reveals; CSS handles micro
  transitions. Everything degrades under `prefers-reduced-motion`.

## Performance (target: Lighthouse 95+)

- RSC-first; minimal client JS. R3F and the Cal.com embed are lazy-loaded.
- `next/font` self-hosts fonts (no layout shift).
- `optimizePackageImports` for lucide / framer-motion / drei.
- Image formats AVIF/WebP; security headers set in `next.config.ts`.

## Accessibility

- Semantic landmarks, single `h1`, ordered headings, skip link.
- Radix primitives for accordion/dialog (keyboard + focus handled).
- Visible `:focus-visible` rings; honeypot + labelled, described form fields.
- Full `prefers-reduced-motion` support (Lenis/GSAP/parallax disabled).

## SEO

- Per-route metadata via `lib/seo.ts`, canonical URLs, OG/Twitter cards.
- Dynamic edge OG image (`app/opengraph-image.tsx`).
- `robots.ts`, `sitemap.ts`, and JSON-LD (`Organization`, `FAQPage`).

## Notes / TODO before launch

- Favicon set is wired (favicon.ico, favicon.svg, 16/32/48/180/192/512 PNGs, apple-touch-icon, android-chrome) and `app/icon.tsx` / `app/apple-icon.tsx` render the official Veniaro "V" wordmark.
- Wire `RESEND_API_KEY` in `app/api/contact/route.ts` (delivery is stubbed).
- Replace the Cal.com URL and case-study mockups with real assets.
