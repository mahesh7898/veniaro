"use client";

import { useEffect, useRef } from "react";
import {
  m,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Activity, Check, Cpu, TrendingUp, Zap } from "lucide-react";
import { Pill } from "@/components/primitives/pill";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";
import { cssVars } from "@/lib/css";
import { gsap } from "@/lib/gsap";

/**
 * Interactive floating "AI dashboard" — the hero's right column.
 * - 3D tilt + layered mouse parallax (Framer springs).
 * - Idle float on the satellite cards (Framer, separate node so it never
 *   fights the parallax/intro transforms).
 * - GSAP intro timeline reveals the stack on mount (core GSAP only, no
 *   ScrollTrigger — this whole component is lazy-loaded, so GSAP stays out
 *   of the critical bundle).
 * - Fully static under reduced-motion / coarse pointer.
 */
export function HeroDashboard() {
  const reduce = usePrefersReducedMotion();
  const fine = useHasFinePointer();
  const interactive = fine && !reduce;

  const wrapRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  // Normalized pointer position, -0.5 … 0.5 (center = 0).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });

  // Whole-scene 3D tilt.
  const rotateY = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (!interactive) return;
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px.set((e.clientX - (r.left + r.width / 2)) / r.width);
      py.set((e.clientY - (r.top + r.height / 2)) / r.height);
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [interactive, px, py]);

  // GSAP intro — reveal the card stack once on mount.
  useEffect(() => {
    if (reduce) return;
    const scene = sceneRef.current;
    if (!scene) return;
    const targets = scene.querySelectorAll("[data-intro]");
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 44,
        opacity: 0,
        scale: 0.92,
        rotateX: -12,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
        clearProps: "transform,opacity",
      });
    }, scene);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-lg [perspective:1400px]"
    >
      {/* Gradient glow behind the stack */}
      <div
        aria-hidden
        className="vn-glow absolute inset-x-6 top-6 bottom-10 opacity-80"
        style={cssVars({ "--vn-accent": "var(--vn-violet)" })}
      />
      <div
        aria-hidden
        className="vn-glow absolute -right-6 bottom-0 size-40 opacity-70"
        style={cssVars({ "--vn-accent": "var(--vn-blue)" })}
      />

      <m.div
        ref={sceneRef}
        style={
          interactive
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative"
        animate={
          reduce
            ? undefined
            : { y: [0, -6, 0] }
        }
        transition={
          reduce
            ? undefined
            : { duration: 7, ease: "easeInOut", repeat: Infinity }
        }
      >
        {/* ---- Main dashboard panel ---- */}
        <div
          data-intro
          className="vn-gradient-ring relative z-10 rounded-2xl border border-border bg-surface/90 p-5 shadow-[var(--vn-shadow-lift)] backdrop-blur-xl"
          style={{ transform: "translateZ(40px)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-[image:var(--vn-grad-brand)]">
                <Cpu className="size-4 text-white" strokeWidth={2} />
              </span>
              <div>
                <p className="text-[0.82rem] font-medium text-heading">
                  Veniaro Automations
                </p>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  WhatsApp · Voice · Workflows
                </p>
              </div>
            </div>
            <Pill
              dot
              dotColor="var(--vn-success)"
              dotClassName="shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]"
            >
              Live
            </Pill>
          </div>

          {/* Area chart */}
          <div className="mt-5 rounded-xl border border-border bg-background/40 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Messages / min
              </span>
              <span className="inline-flex items-center gap-1 text-[0.72rem] font-medium text-success">
                <TrendingUp className="size-3" /> +38%
              </span>
            </div>
            <Sparkline />
          </div>

          {/* Metrics row */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Metric icon={Zap} label="Avg reply" value="1.2s" />
            <Metric icon={Activity} label="Resolved" value="94%" />
          </div>

          {/* Eval progress */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Automation health
              </span>
              <span className="text-[0.72rem] font-medium text-foreground">98%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <m.span
                className="block h-full rounded-full bg-[image:var(--vn-grad-brand)]"
                initial={{ width: reduce ? "98%" : "0%" }}
                animate={{ width: "98%" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
              />
            </div>
          </div>
        </div>

        {/* ---- Floating satellite cards ---- */}
        <FloatCard
          className="absolute -left-6 top-8 z-20"
          depthX={sx}
          depthY={sy}
          depth={26}
          translateZ={80}
          bob={7}
          interactive={interactive}
        >
          <span className="grid size-7 place-items-center rounded-md bg-success/15">
            <Check className="size-3.5 text-success" strokeWidth={2.5} />
          </span>
          <div>
            <p className="text-[0.72rem] font-medium text-heading">Reply sent</p>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
              WhatsApp · 1.2s
            </p>
          </div>
        </FloatCard>

        <FloatCard
          className="absolute -right-5 top-1/3 z-20"
          depthX={sx}
          depthY={sy}
          depth={40}
          translateZ={100}
          bob={10}
          interactive={interactive}
        >
          <span className="grid size-7 place-items-center rounded-md bg-violet/15">
            <TrendingUp className="size-3.5 text-violet-bright" strokeWidth={2.5} />
          </span>
          <div>
            <p className="text-[0.72rem] font-medium text-heading">Conversion</p>
            <p className="vn-grad-text font-display text-[0.95rem] font-semibold">
              +38.2%
            </p>
          </div>
        </FloatCard>

        <FloatCard
          className="absolute -bottom-5 left-10 z-20"
          depthX={sx}
          depthY={sy}
          depth={32}
          translateZ={70}
          bob={8}
          interactive={interactive}
        >
          <div className="flex -space-x-1.5">
            {["#8b5cf6", "#2563eb", "#6366f1"].map((c) => (
              <span
                key={c}
                className="size-5 rounded-full border border-surface"
                style={{ background: c }}
              />
            ))}
          </div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-foreground">
            3 agents active
          </p>
        </FloatCard>
      </m.div>
    </div>
  );
}

/* ---- Satellite card: parallax layer → GSAP intro → idle float ---- */
function FloatCard({
  children,
  className,
  depthX,
  depthY,
  depth,
  translateZ,
  bob,
  interactive,
}: {
  children: React.ReactNode;
  className?: string;
  depthX: MotionValue<number>;
  depthY: MotionValue<number>;
  depth: number;
  translateZ: number;
  bob: number;
  interactive: boolean;
}) {
  const x = useTransform(depthX, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(depthY, [-0.5, 0.5], [-depth, depth]);

  return (
    <m.div
      className={className}
      style={interactive ? { x, y } : undefined}
    >
      <div data-intro style={{ transform: `translateZ(${translateZ}px)` }}>
        <m.div
          animate={interactive ? { y: [0, -bob, 0] } : undefined}
          transition={{ duration: 4 + bob / 4, ease: "easeInOut", repeat: Infinity }}
          className="flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3 py-2.5 shadow-[var(--vn-shadow-soft)] backdrop-blur-xl"
        >
          {children}
        </m.div>
      </div>
    </m.div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Zap;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-3">
      <Icon className="size-4 text-violet-bright" strokeWidth={1.8} />
      <p className="mt-2 font-display text-lg font-semibold text-heading">{value}</p>
      <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
    </div>
  );
}

/** Static SVG area chart with a brand-gradient stroke + fill. */
function Sparkline() {
  const pts = "0,26 14,20 28,23 42,12 56,16 70,7 84,11 98,4 112,8 126,2";
  return (
    <svg
      viewBox="0 0 126 30"
      className="mt-2 h-14 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="vn-spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="vn-spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(139,92,246,0.35)" />
          <stop offset="100%" stopColor="rgba(139,92,246,0)" />
        </linearGradient>
      </defs>
      <polygon points={`${pts} 126,30 0,30`} fill="url(#vn-spark-fill)" />
      <m.polyline
        points={pts}
        fill="none"
        stroke="url(#vn-spark)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut", delay: 0.5 }}
      />
    </svg>
  );
}
