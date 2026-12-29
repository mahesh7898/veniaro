"use client";

import { m, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();
  return (
    <m.div
      data-stagger=""
      className={cn(className)}
      variants={staggerParent}
      initial={reduce ? false : "hidden"}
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
