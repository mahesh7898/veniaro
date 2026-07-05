"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { Mic, PhoneOff, Volume2 } from "lucide-react";
import { VOICE_TRANSCRIPT } from "@/constants/content";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const BARS = Array.from({ length: 32 }, (_, i) => i);

/** Deterministic per-bar heights so SSR and client agree (no Math.random). */
function barHeights(i: number): [number, number] {
  const low = 5 + ((i * 5) % 11);
  const high = 16 + ((i * 13) % 22);
  return [low, high];
}

function fmt(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * AI call interface — a live-call card with an animated waveform, a running
 * timer, and a conversation timeline that fills in as the call "progresses".
 * Fully static under reduced motion.
 */
export function VoiceCall() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [seconds, setSeconds] = useState(0);
  const [lines, setLines] = useState(0);

  // Running call timer.
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inView, reduce]);

  // Transcript reveal.
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setLines(VOICE_TRANSCRIPT.length);
      return;
    }
    if (lines >= VOICE_TRANSCRIPT.length) return;
    const id = setTimeout(() => setLines((n) => n + 1), 1300);
    return () => clearTimeout(id);
  }, [inView, lines, reduce]);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="vn-glow absolute inset-6 opacity-70" />
      <div className="vn-gradient-ring relative rounded-2xl border border-border bg-surface/90 p-6 shadow-[var(--vn-shadow-lift)] backdrop-blur-xl md:p-7">
        {/* caller identity */}
        <div className="flex items-center gap-3.5">
          <span className="relative grid size-12 place-items-center rounded-full bg-[image:var(--vn-grad-brand)] font-display text-lg font-semibold text-white">
            AI
            <m.span
              aria-hidden
              className="absolute inset-0 rounded-full ring-1 ring-violet-bright/60"
              animate={reduce ? undefined : { scale: [1, 1.35], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          </span>
          <div className="flex-1">
            <p className="font-display text-[0.98rem] font-semibold text-heading">
              AI Receptionist
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-success">
              <span className="size-1.5 rounded-full bg-success shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
              In call · {fmt(seconds)}
            </p>
          </div>
          <Volume2 className="size-4 text-muted" strokeWidth={1.8} />
        </div>

        {/* waveform */}
        <div className="mt-6 flex h-16 items-center justify-center gap-[3px] rounded-xl border border-border bg-background/50 px-4">
          {BARS.map((i) => {
            const [low, high] = barHeights(i);
            return (
              <m.span
                key={i}
                className="w-[3px] rounded-full bg-[image:var(--vn-grad-brand)]"
                style={{ height: reduce ? (low + high) / 2 : low }}
                animate={reduce ? undefined : { height: [low, high, low] }}
                transition={{
                  duration: 0.8 + (i % 5) * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 7) * 0.08,
                }}
              />
            );
          })}
        </div>

        {/* transcript timeline */}
        <div className="mt-5 flex flex-col gap-2.5">
          {VOICE_TRANSCRIPT.slice(0, lines).map((line, idx) => {
            const ai = line.speaker === "AI";
            return (
              <m.div
                key={idx}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_VN }}
                className="flex items-start gap-2.5"
              >
                <span
                  className={
                    "mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] " +
                    (ai ? "text-violet-bright" : "text-muted")
                  }
                >
                  {ai ? "AI" : "Caller"}
                </span>
                <span className="text-[0.82rem] leading-relaxed text-foreground">
                  {line.text}
                </span>
              </m.div>
            );
          })}
        </div>

        {/* controls */}
        <div className="mt-6 flex items-center justify-center gap-4 border-t border-border pt-5">
          <span className="grid size-10 place-items-center rounded-full border border-border bg-surface-2 text-foreground">
            <Mic className="size-4" strokeWidth={1.8} />
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-danger text-white shadow-[0_10px_30px_-12px_rgba(248,113,113,0.7)]">
            <PhoneOff className="size-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}
