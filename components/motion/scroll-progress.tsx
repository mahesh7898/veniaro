"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Top scroll-progress bar — a brand-gradient line that fills with page
 * progress. Reads `scrollYProgress` (Lenis-safe) and smooths it with a
 * spring. Purely a scaleX transform → GPU-cheap.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = usePrefersReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-[image:var(--vn-grad-brand)]"
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
    />
  );
}
