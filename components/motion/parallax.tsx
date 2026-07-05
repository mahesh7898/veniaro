"use client";

import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/**
 * Mouse parallax — children drift opposite the cursor within the wrapper.
 * `strength` is the max px offset. Fine-pointer + motion-safe only.
 */
export function MouseParallax({
  children,
  className,
  strength = 20,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useHasFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x.set(((e.clientX - (r.left + r.width / 2)) / r.width) * -strength);
      y.set(((e.clientY - (r.top + r.height / 2)) / r.height) * -strength);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, strength, x, y]);

  return (
    <div ref={ref} className={cn(className)}>
      <m.div style={enabled ? { x: sx, y: sy } : undefined}>
        {children}
      </m.div>
    </div>
  );
}

/**
 * Scroll parallax — translates children vertically as the element passes
 * through the viewport. Lenis-safe (reads scroll, never controls it).
 */
export function ScrollParallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  /** Total px of travel across the scroll range. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={cn(className)}>
      <m.div style={reduce ? undefined : { y }}>{children}</m.div>
    </div>
  );
}
