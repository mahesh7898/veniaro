"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_VN } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Image/media zoom-on-hover. The frame clips; the inner content scales up
 * smoothly. Transform-only, so it stays 60fps. Under reduced-motion the
 * global CSS collapses the transition to a no-op.
 */
export function ImageZoom({
  children,
  className,
  scale = 1.06,
}: {
  children: ReactNode;
  className?: string;
  scale?: number;
}) {
  return (
    <div className={cn("group overflow-hidden", className)} data-cursor="hover">
      <m.div
        className="size-full"
        initial={{ scale: 1 }}
        whileHover={{ scale }}
        transition={{ duration: 0.6, ease: EASE_VN }}
      >
        {children}
      </m.div>
    </div>
  );
}
