"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  m,
  useInView,
  useMotionValue,
  useMotionTemplate,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";

/**
 * Premium before/after comparison. The "after" layer is clipped by a divider
 * that sweeps in once on view and follows the pointer on fine-pointer devices.
 * Static at 50% under reduced motion. Visuals are CSS product demonstrations.
 */
export function ImageCompare() {
  const reduce = usePrefersReducedMotion();
  const fine = useHasFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const pos = useMotionValue(reduce ? 50 : 62);
  const afterClip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const dividerLeft = useMotionTemplate`${pos}%`;

  // Intro sweep once in view.
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(pos, [62, 32, 55], {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, reduce, pos]);

  const onMove = (e: React.PointerEvent) => {
    if (!fine || reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = ((e.clientX - r.left) / r.width) * 100;
    pos.set(Math.max(4, Math.min(96, v)));
  };

  return (
    <div className="relative [perspective:1400px]">
      <div aria-hidden className="vn-glow absolute inset-6 opacity-70" />
      <div
        ref={ref}
        onPointerMove={onMove}
        data-cursor="hover"
        className="vn-gradient-ring relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-border shadow-[var(--vn-shadow-glass)]"
      >
        {/* BEFORE — dull raw photo */}
        <div className="absolute inset-0 grid place-items-center bg-[image:radial-gradient(120%_120%_at_50%_120%,rgba(120,120,140,0.25),transparent_60%),var(--vn-surface-2)]">
          <div className="size-28 rounded-2xl bg-surface-3 shadow-inner md:size-36" />
          <span className="absolute left-4 top-4 rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted backdrop-blur">
            Before
          </span>
          <span className="absolute bottom-4 left-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
            Raw phone photo
          </span>
        </div>

        {/* AFTER — studio-quality, clipped by the divider */}
        <m.div
          style={{ clipPath: afterClip }}
          className="absolute inset-0 grid place-items-center bg-[image:radial-gradient(120%_120%_at_20%_0%,rgba(139,92,246,0.5),transparent_55%),radial-gradient(120%_120%_at_100%_100%,rgba(37,99,235,0.45),transparent_55%),var(--vn-surface-1)]"
        >
          <div className="size-28 rounded-2xl bg-[image:linear-gradient(135deg,rgba(255,255,255,0.9),rgba(199,177,255,0.7))] shadow-[0_20px_50px_-20px_rgba(139,92,246,0.8)] md:size-36" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-violet-bright/40 bg-background/70 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-violet-bright backdrop-blur">
            <Sparkles className="size-3" /> After
          </span>
          <span className="absolute bottom-4 right-4 vn-grad-text font-mono text-[0.6rem] uppercase tracking-[0.14em]">
            Studio quality
          </span>
        </m.div>

        {/* Divider + handle */}
        <m.div
          style={{ left: dividerLeft }}
          className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-white/70 shadow-[0_0_12px_2px_rgba(255,255,255,0.4)]"
        >
          <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-background/80 text-white backdrop-blur">
            <ChevronLeft className="size-3" />
            <ChevronRight className="size-3" />
          </span>
        </m.div>
      </div>
    </div>
  );
}
