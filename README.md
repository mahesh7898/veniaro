# Veniaro

Veniaro’s single-page website covers website and mobile app development, WhatsApp and voice AI, business automation, and marketing. It uses Next.js 15 with the App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion and Radix UI.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The page and all demos work without credentials. The contact form needs the configuration below for live delivery.

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## Configuration

Use `.env.example` as a reference. Keep local values in `.env.local` and production values in the hosting provider’s environment settings.

- Set `NEXT_PUBLIC_SITE_URL` to the public origin before building. This sets canonical links, robots, the sitemap, structured data and social previews.
- Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` for delivery. Verify the sender domain in Resend. Without credentials the API returns 503 and the form offers a direct email link.
- To enable Cloudflare Turnstile, configure both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Leave both unset when testing locally without keys. Keep `TURNSTILE_SKIP` off in production.
- The default limit is five submissions per IP every ten minutes per server process. Configure `CONTACT_RATE_LIMIT_MAX` and `CONTACT_RATE_LIMIT_WINDOW_MIN` to change it.
- Rebuild when changing a `NEXT_PUBLIC_` variable.

## Editing the site

- `app/page.tsx` composes the homepage. Keep its section IDs in sync with `constants/services.ts`, which drives navigation, service shortcuts, the contact picker and the search catalog.
- `constants/content.ts` contains section copy and FAQ answers. `constants/site.ts` holds public contact details and metadata. The delivery inbox is set separately on the server.
- `components/sections/booking-demo.tsx` demonstrates an app booking flow locally. No reservation is sent or saved. Audio and video samples load on play.
- `styles/tokens.css` and `app/globals.css` define the theme. Inter and Geist Mono are served locally via `next/font`.

## Release checks

Check the six navigation targets on desktop and mobile. Try the booking demo at `/#apps`, then use **Plan my app** to confirm the contact form selects App Development. Verify the configured inbox receives a test enquiry before going live.
