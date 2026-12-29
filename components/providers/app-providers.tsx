"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { CursorTracker } from "@/components/motion/cursor-tracker";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <CursorTracker />
          {children}
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
