"use client";

import type { ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";

/**
 * Single client boundary that composes all app-wide providers.
 *
 * `LazyMotion` loads only the `domAnimation` feature set (animations,
 * variants, exit, hover/focus/tap gestures, whileInView) exactly once, so
 * every component imports the lightweight `m` component instead of bundling
 * the full `motion` feature tree. `strict` fails the build loudly if any
 * `motion.*` component slips back in.
 *
 * Global decoration (scroll progress bar, cursor glow, custom cursor) is
 * deliberately NOT mounted here: it is styled for the dark legacy system and
 * is owned by app/(legacy)/layout.tsx. Route groups opt into their own chrome.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <LenisProvider>{children}</LenisProvider>
      </LazyMotion>
    </ThemeProvider>
  );
}
