"use client";

import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Lenis owns the smooth-scroll loop via its own RAF (`autoRaf`).
 *
 * Under prefers-reduced-motion the component stays mounted and smoothing is
 * turned off through options instead of being unmounted. Swapping
 * `<ReactLenis>` for a fragment is a change of element *type* at this position,
 * which makes React throw away and rebuild the entire application subtree
 * below it — on every reduced-motion machine, once, right after hydration.
 * `lerp: 1` means each frame lands exactly on the target scroll position, so
 * wheel and keyboard scrolling behave natively; `smoothWheel: false` stops
 * Lenis intercepting the wheel at all.
 *
 * V2 has no scroll-linked motion — no `useScroll`, no parallax — so nothing on
 * the paper routes depends on Lenis's frame loop. It is smoothing only, and the
 * legacy dark page is the only surface with scroll-driven effects to sync.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <ReactLenis
      root
      options={{ lerp: reduceMotion ? 1 : 0.1, smoothWheel: !reduceMotion }}
    >
      {children}
    </ReactLenis>
  );
}
