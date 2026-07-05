"use client";

import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Lenis owns the smooth-scroll loop via its own RAF (`autoRaf`). Disabled
 * entirely under prefers-reduced-motion (native scroll restored).
 *
 * Note: the site drives all scroll-linked motion through Framer's `useScroll`
 * (parallax, progress bar, footer wordmark), so there is no GSAP ScrollTrigger
 * to sync — keeping GSAP out of the critical bundle. The only GSAP usage is the
 * hero dashboard's mount intro, which is lazy-loaded with that component.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
