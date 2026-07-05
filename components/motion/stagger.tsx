"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { staggerChild, staggerParent, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Parent container that staggers direct <StaggerItem/> children on view. */
export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div
      className={cn(className)}
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div className={cn(className)} variants={staggerChild}>
      {children}
    </m.div>
  );
}
