import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/v2/button";
import { Container } from "@/components/v2/layout-primitives";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import { Wordmark } from "@/components/v2/wordmark";
import { SITE_CTA } from "@/constants/nav";

/**
 * 404, in V2 chrome.
 *
 * This file sits at the app root rather than inside `app/(site)`, because a
 * not-found nested in a route group only catches unmatched paths *below* that
 * group's segments — an unknown top-level URL needs the root boundary. The
 * trade-off is that it gets no layout from either group, so it carries its own
 * `.vb-root` scope and its own minimal chrome: a wordmark and a way out. It
 * deliberately does not render `SiteHeader`/`SiteFooter`, which would mean
 * duplicating the layout's structure in a file that must keep working when
 * something else has already gone wrong.
 *
 * Archivo is loaded by `app/(site)/layout.tsx` and so is unavailable here;
 * `--vb-font-display` falls back to Inter. That is on purpose — an error page
 * should not be the thing that requests a webfont.
 */
export const metadata: Metadata = {
  title: "Page not found | Veniaro",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="vb-root flex min-h-dvh flex-col bg-vb-paper">
      <header className="border-b-2 border-vb-ink">
        <Container className="flex h-16 items-center md:h-[72px]">
          <Wordmark />
        </Container>
      </header>

      <main id="main" className="flex flex-1 items-center py-[var(--vb-block)]">
        <Container>
          <span
            aria-hidden
            className="vb-index block text-[clamp(4.5rem,17vw,11rem)] leading-[0.85]"
          >
            404
          </span>
          <SectionLabel className="mt-8">Not found</SectionLabel>
          <Heading level="h1" as="h1" className="mt-5 max-w-[24ch]">
            That page is not here.
          </Heading>
          <Lead className="mt-6 max-w-[52ch]">
            The address may be mistyped, or the page may have moved — we
            restructured the site recently, so an old bookmark is the likeliest
            explanation.
          </Lead>

          <ul className="mt-10 grid max-w-[46rem] gap-0 border-t-2 border-vb-ink sm:grid-cols-3">
            {[
              { label: "Websites", href: "/websites" },
              { label: "Applications", href: "/applications" },
              { label: "AI Automation", href: "/ai-automation" },
            ].map((item) => (
              <li key={item.href} className="border-b-2 border-vb-ink">
                <Link
                  href={item.href}
                  className="vb-label flex items-center gap-2 py-4 text-vb-ink hover:text-vb-accent sm:justify-between"
                >
                  {item.label}
                  <span aria-hidden>&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" arrow>
              <Link href="/">Back to home</Link>
            </Button>
            <Button asChild variant="quiet" size="lg">
              <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
            </Button>
          </div>
        </Container>
      </main>
    </div>
  );
}
