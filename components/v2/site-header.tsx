"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/v2/button";
import { MobileNav } from "@/components/v2/mobile-nav";
import { Wordmark } from "@/components/v2/wordmark";
import { SITE_CTA, SITE_NAV } from "@/constants/nav";
import { useScrollState } from "@/hooks/use-scroll-state";
import { cn } from "@/lib/utils";

/**
 * V2 header — "Paper & Press".
 *
 * A single 2px ink rule separates the bar from the page, and the bar itself is
 * opaque paper: no blur, no translucency, no gradient. Once the page scrolls
 * the bar gains a hard offset shadow, which is the only state change — enough
 * to read as "lifted" without any of the glassmorphism the brief rules out.
 *
 * Desktop links are mono technical labels. The active route is marked by a
 * solid ink underline; hovering thickens a link's underline rather than moving
 * it, so nothing in the bar shifts position on hover.
 */
export function SiteHeader() {
  const scrolled = useScrollState(12);
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "sticky top-0 z-[100] border-b-2 border-vb-ink bg-vb-paper",
        "transition-shadow duration-[var(--vb-dur)] ease-vb-out",
        scrolled && "shadow-vb-xs",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[var(--vb-container)] items-center justify-between gap-6 px-[var(--vb-gutter)] md:h-[72px]">
        <Wordmark />

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {SITE_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  // py-3 rather than py-1.5: at `vb-label`'s 11px with
                  // `line-height: 1` the link box was ~23px tall, and this nav
                  // is reachable by touch on a tablet at 768–1024px. The bar
                  // height is fixed, so the extra padding costs no layout.
                  "vb-label relative py-3 transition-colors duration-[var(--vb-dur-fast)]",
                  "after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:bg-vb-ink",
                  "after:origin-left after:transition-transform after:duration-[var(--vb-dur-fast)] after:ease-vb-snap",
                  active
                    ? "text-vb-ink after:scale-x-100"
                    : "text-vb-muted after:scale-x-0 hover:text-vb-ink hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="primary" size="sm" arrow className="hidden sm:inline-flex">
            <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
