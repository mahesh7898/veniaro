"use client";

import type { ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { CursorProvider } from "@/components/cursor/cursor-provider";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { ScrollProgress } from "@/components/motion/scroll-progress";

/**
 * Single client boundary that composes all app-wide providers + global FX.
 *
 * `LazyMotion` loads only the `domAnimation` feature set (animations,
 * variants, exit, hover/focus/tap gestures, whileInView) exactly once, so
 * every component imports the lightweight `m` component instead of bundling
 * the full `motion` feature tree. `strict` fails the build loudly if any
 * `motion.*` component slips back in.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <LenisProvider>
          <ScrollProgress />
          <CursorGlow />
          {children}
          <CursorProvider />
        </LenisProvider>
      </LazyMotion>
    </ThemeProvider>
  );
}
