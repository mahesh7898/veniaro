import type { Viewport } from "next";
import { SiteFooter } from "@/components/v2/site-footer";
import { SiteHeader } from "@/components/v2/site-header";
import { VeniaroAi } from "@/components/v2/veniaro-ai";

/**
 * V2 chrome — the neo-brutalist "Paper & Press" system.
 *
 * Local system font fallbacks are defined in the shared CSS variables.
 * The wrapper carries the `.vb-root` scope (which defeats the legacy global
 * border/heading colours) and a `min-h-dvh` paper fill. `body` is paper too
 * since the homepage swap, so a short page and an overscroll bounce both show
 * paper rather than the old near-black.
 */
export const viewport: Viewport = {
  themeColor: "#f5f3ee",
  colorScheme: "light",
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className="vb-root flex min-h-dvh flex-col bg-vb-paper"
    >
      {/* Twin of the `@media (scripting: none)` rule in styles/brutal.css.
          Scroll reveals ship at `opacity: 0` because framer-motion writes
          `initial` into the server-rendered inline style, so with JS off most
          of this site is invisible. The media query covers current browsers;
          this covers the rest, and costs nothing when scripting is on. */}
      <noscript>
        <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
      </noscript>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      {/* Veniaro AI. Mounted once here so every V2 route can open it — the
          panel portals to <body>, so its position in this tree only decides
          which routes carry it, not where it renders. */}
      <VeniaroAi />
    </div>
  );
}
