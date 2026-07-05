"use client";

import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/**
 * 3D pointer tilt for cards. The element leans toward the cursor with a soft
 * spring; no-op (plain wrapper) on touch / reduced-m. A single transform
 * (rotateX/rotateY) keeps it cheap and 60fps.
 */
export function Tilt({
  children,
  className,
  max = 7,
  glare = false,
}: {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  max?: number;
  /** Add a soft moving highlight. */
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useHasFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 18, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 180, damping: 18, mass: 0.5 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const glareBg = useTransform([sx, sy], ([x, y]) => {
    const gx = (Number(x) + 0.5) * 100;
    const gy = (Number(y) + 0.5) * 100;
    return `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28), transparent 45%)`;
  });

  if (!enabled) return <div className={className}>{children}</div>;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - (r.left + r.width / 2)) / r.width);
    py.set((e.clientY - (r.top + r.height / 2)) / r.height);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <m.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className={cn("relative", className)}
    >
      {children}
      {glare && (
        <m.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
          style={{ background: glareBg }}
        />
      )}
    </m.div>
  );
}
