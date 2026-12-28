import type { Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { CursorProvider } from "@/components/cursor/cursor-provider";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { ScrollProgress } from "@/components/motion/scroll-progress";

/**
 * Legacy chrome — the original dark "Aperture" single-page site.
 *
 * Scoped to its own route group so the V2 neo-brutalist routes in
 * app/(site) can carry a completely different shell without either system
 * leaking into the other. This group is deleted once the V2 homepage ships.
 *
 * The global decoration (scroll progress, cursor glow, custom cursor) used to
 * live in AppProviders; it is dark-system styling, so it moved here rather
 * than bleeding onto paper routes. DOM order is unchanged from before.
 *
 * The dark canvas is painted by the wrapper below rather than by `body`: since
 * the homepage swap, `body` is paper because `/` is a V2 route.
 *
 * General Sans is requested here rather than in the root layout because
 * `--vn-font-display` is the only thing that uses it, and `--vn-*` is the dark
 * system. In the root `<head>` it was a render-blocking cross-origin stylesheet
 * on every V2 page, for a face those pages never render — Archivo comes from
 * `next/font` in app/(site)/layout.tsx and is self-hosted. React hoists the tag
 * to `<head>` from here. It goes away entirely with this route group.
 */
export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  colorScheme: "dark",
};

export default function LegacyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-[var(--vn-bg)]">
      <link
        rel="preconnect"
        href="https://api.fontshare.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
      />
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      {/* Floating WhatsApp CTA — legacy-only, fixed bottom-right. */}
      <WhatsAppFab />
      <CursorProvider />
    </div>
  );
}
