"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Context-aware custom cursor: a small dot that expands into a ring over
 * interactive elements. Fine-pointer + motion-safe only; otherwise renders
 * nothing and the native cursor is used.
 */
export function CursorProvider() {
  const fine = useHasFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement;
      setActive(!!el.closest("a, button, [data-cursor='hover']"));
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
      style={{ x: sx, y: sy }}
    >
      <m.span
        className="block -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet bg-violet/20"
        animate={{
          width: active ? 44 : 12,
          height: active ? 44 : 12,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
    </m.div>
  );
}
