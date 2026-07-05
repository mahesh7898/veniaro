"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/**
 * Floating object — a gentle, endless vertical bob (optional drift + rotate).
 * Idle ambient motion for decorative elements. Disabled under reduced-m.
 */
export function Float({
  children,
  className,
  amplitude = 8,
  duration = 5,
  delay = 0,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
}) {
  const reduce = usePrefersReducedMotion();

  return (
    <m.div
      className={cn(className)}
      animate={
        reduce
          ? undefined
          : { y: [0, -amplitude, 0], rotate: rotate ? [0, rotate, 0] : undefined }
      }
      transition={{ duration, ease: "easeInOut", repeat: Infinity, delay }}
    >
      {children}
    </m.div>
  );
}
