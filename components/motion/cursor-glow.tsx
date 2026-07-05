"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";

/**
 * Cursor glow — a large, soft violet radial that trails the pointer to give
 * the page ambient depth. Fixed, pointer-events-none, blurred, and lerped
 * with a gentle spring. Fine-pointer + motion-safe only; renders nothing
 * otherwise. A single translate transform keeps it 60fps.
 */
export function CursorGlow() {
  const fine = useHasFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.8 });
  const sy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.8 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 hidden lg:block"
      style={{ x: sx, y: sy }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 520,
          height: 520,
          background:
            "radial-gradient(circle, rgba(139,92,246,0.10), rgba(37,99,235,0.06) 40%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />
    </m.div>
  );
}
