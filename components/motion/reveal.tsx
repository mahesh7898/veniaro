"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { REVEAL_VARIANTS, viewportOnce, type RevealVariant } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before the reveal begins. */
  delay?: number;
  /** Motion style: fade-up (default), slide-left, slide-right, blur, zoom. */
  variant?: RevealVariant;
  as?: "div" | "section" | "li" | "span" | "h2";
  /** Re-run every time it enters the viewport (default: once). */
  once?: boolean;
}

/**
 * Reveal-on-scroll wrapper. One primitive covers Fade Up, Slide Left/Right,
 * Blur Reveal, and Zoom via `variant`. Reduced-motion is honored globally
 * (transitions collapse to ~0ms), and every variant is transform/opacity
 * based for 60fps — `blur` animates `filter` only on entrance.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  as = "div",
  once = true,
}: RevealProps) {
  const MotionTag = m[as];
  const reduce = useReducedMotion();
  return (
    <MotionTag
      data-reveal=""
      className={cn(className)}
      variants={REVEAL_VARIANTS[variant]}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={once ? viewportOnce : { margin: "-10% 0px -10% 0px" }}
      transition={{ delay }}
      style={variant === "blur" ? { willChange: "filter, transform, opacity" } : undefined}
    >
      {children}
    </MotionTag>
  );
}
