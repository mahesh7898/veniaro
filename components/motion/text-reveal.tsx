"use client";

import { m } from "framer-motion";
import { textRevealParent, textRevealWord, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  /** Words (case-insensitive, punctuation-stripped) rendered with the brand gradient. */
  gradientWords?: string[];
  /** Give the gradient words a slow animated shimmer. */
  animateGradient?: boolean;
  /** Play immediately on mount instead of on scroll into view. */
  animateOnMount?: boolean;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Word-by-word rising reveal. Each word sits in an overflow-clip wrapper and
 * rises from below with a small stagger — the premium headline entrance.
 * Pure transform + opacity (60fps); collapses instantly under reduced-m.
 */
export function TextReveal({
  text,
  className,
  gradientWords = [],
  animateGradient = false,
  animateOnMount = false,
  delay = 0,
  as = "h2",
}: TextRevealProps) {
  const MotionTag = m[as];
  const set = new Set(gradientWords.map((w) => w.toLowerCase()));
  const words = text.split(" ");

  const activation = animateOnMount
    ? { initial: "hidden" as const, animate: "visible" as const }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: viewportOnce,
      };

  return (
    <MotionTag
      className={cn("[text-wrap:balance]", className)}
      variants={textRevealParent}
      transition={{ delayChildren: delay }}
      {...activation}
    >
      {words.map((word, i) => {
        const clean = word.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
        const isGradient = set.has(clean);
        return (
          <span key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <m.span
                variants={textRevealWord}
                className={cn(
                  "inline-block",
                  isGradient && "vn-keyword",
                  isGradient && animateGradient && "vn-animate-gradient",
                )}
              >
                {word}
              </m.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </MotionTag>
  );
}
