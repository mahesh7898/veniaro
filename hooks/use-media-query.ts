"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * SSR-safe media query hook.
 *
 * `useSyncExternalStore` rather than `useState` + `useEffect`: with the effect
 * version the first *client* render also returned `false`, one commit behind the
 * truth, so anything gated on a query mounted in the wrong mode and then
 * switched. That was harmless for cosmetic gates and not harmless for
 * `prefers-reduced-motion` — a reduced-motion user got the animated tree for a
 * frame, and any component that swapped element type on the flip remounted its
 * whole subtree. Here the server snapshot is `false` (there is no viewport to
 * measure), and the client's very first render already reads `matchMedia`.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    // Server snapshot. Also used for the hydration render, so markup matches.
    () => false,
  );
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");

/** True only for devices with a precise pointer (enables cursor effects). */
export const useHasFinePointer = () => useMediaQuery("(pointer: fine)");
