"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/v2/button";
import { SITE_CTA, SITE_NAV } from "@/constants/nav";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_SNAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * V2 mobile navigation.
 *
 * Radix Dialog handles the focus trap, ESC and aria wiring; the panel itself
 * is a full-height sheet of paper that slides down behind a 2px ink edge.
 * Links are set at display size and numbered, so the menu reads like an index
 * rather than a list of buttons.
 *
 * The trigger is a drawn glyph — two ink bars that cross into an X — instead of
 * an icon font, so its weight matches the border system exactly. Both bars are
 * pinned to the centre and move by `translate`/`rotate` alone: the first version
 * animated `top` and `bottom`, which is a layout property and forces a reflow of
 * the document on every frame of a 130ms transition.
 *
 * Two subtleties worth keeping:
 * - **No `useLockBody`.** Radix's modal already holds the body; adding our hook
 *   on top of it captures Radix's own `overflow: hidden` as the "original" value
 *   and writes it back on close, leaving the page unscrollable. Same trap
 *   documented in components/v2/veniaro-ai.tsx.
 * - **The sheet closes itself at `md`.** Everything in it is `md:hidden`, so a
 *   phone rotated into landscape (or a resized window) would hide the dialog
 *   while Radix kept the focus trap and scroll lock active — a page that cannot
 *   be scrolled and has no visible way out.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isTabletUp = useMediaQuery("(min-width: 768px)");
  const reduceMotion = usePrefersReducedMotion();

  // Route changes dismiss the sheet. App Router keeps the layout mounted
  // across navigations, so without this the panel would survive the click.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (isTabletUp) setOpen(false);
  }, [isTabletUp]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="vb-press grid size-11 place-items-center border-2 border-vb-ink bg-vb-paper shadow-vb-xs md:hidden"
        >
          <span aria-hidden className="relative block h-[13px] w-[19px]">
            <span
              className={cn(
                "absolute top-1/2 left-0 block h-[2px] w-full origin-center bg-vb-ink transition-transform duration-[var(--vb-dur-fast)] ease-vb-snap",
                open ? "-translate-y-px rotate-45" : "-translate-y-[6.5px]",
              )}
            />
            <span
              className={cn(
                "absolute top-1/2 left-0 block h-[2px] w-full origin-center bg-vb-ink transition-transform duration-[var(--vb-dur-fast)] ease-vb-snap",
                open ? "-translate-y-px -rotate-45" : "translate-y-[4.5px]",
              )}
            />
          </span>
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-[110] bg-vb-ink/35 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.12 : 0.18 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <m.div
                className="fixed inset-x-0 top-0 z-[120] flex max-h-dvh flex-col overflow-y-auto border-b-2 border-vb-ink bg-vb-paper pb-8 md:hidden"
                // A full-viewport slide is exactly the movement reduced-motion
                // asks us not to make, and CSS cannot override framer's inline
                // style — so the guard has to be here.
                initial={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
                animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
                transition={
                  reduceMotion
                    ? { duration: 0.12 }
                    : { duration: 0.34, ease: EASE_SNAP }
                }
              >
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>

                {/* Mirrors the header bar so nothing appears to shift. */}
                <div className="flex h-16 items-center justify-between border-b-2 border-vb-ink px-[var(--vb-gutter)]">
                  <span className="vb-label">Menu</span>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="vb-press grid size-11 place-items-center border-2 border-vb-ink bg-vb-paper shadow-vb-xs"
                  >
                    <span aria-hidden className="relative block size-[15px]">
                      <span className="absolute top-1/2 left-0 block h-[2px] w-full rotate-45 bg-vb-ink" />
                      <span className="absolute top-1/2 left-0 block h-[2px] w-full -rotate-45 bg-vb-ink" />
                    </span>
                  </Dialog.Close>
                </div>

                <nav className="flex flex-col px-[var(--vb-gutter)]">
                  {SITE_NAV.map((item, i) => {
                    const active = pathname === item.href;
                    return (
                      <Dialog.Close asChild key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="group/item flex items-baseline gap-4 border-b-2 border-vb-ink py-5"
                        >
                          <span className="vb-label pt-1">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="vb-h2 text-[2rem] leading-[0.95]">
                            {item.label}
                          </span>
                          {active ? (
                            <span
                              aria-hidden
                              className="ml-auto size-2.5 self-center bg-vb-accent"
                            />
                          ) : null}
                        </Link>
                      </Dialog.Close>
                    );
                  })}
                </nav>

                <div className="px-[var(--vb-gutter)] pt-7">
                  <Dialog.Close asChild>
                    <Button asChild variant="primary" size="lg" arrow className="w-full">
                      <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
                    </Button>
                  </Dialog.Close>
                </div>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
