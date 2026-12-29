"use client";

import { useEffect, useState } from "react";

/** SSR-safe media query hook. Returns false during SSR/first paint. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");

/** True only for devices with a precise pointer (enables cursor effects). */
export const useHasFinePointer = () => useMediaQuery("(pointer: fine)");
