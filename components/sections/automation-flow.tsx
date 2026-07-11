"use client";

import { Fragment } from "react";
import { m } from "framer-motion";
import { AccentSurface } from "@/components/primitives/accent-surface";
import { BIZ_FLOW } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Animated Trigger → AI Engine → Action diagram. The connector lines
 * self-draw on view; a soft pulse travels along each segment to imply
 * flow. Cards glow in sequence. Static under reduced motion.
 */
export function AutomationFlow() {
  const reduce = usePrefersReducedMotion();

  return (
    <AccentSurface
      accent="cyan"
      className="rounded-2xl p-6 shadow-[var(--vn-shadow-glass)] md:p-10"
    >
      <div
        aria-hidden
        className="vn-glow absolute -right-10 -top-16 size-56 opacity-70"
      />
      <div className="relative flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {BIZ_FLOW.map((node, i) => {
          const Icon = resolveIcon(node.icon);
          const last = i === BIZ_FLOW.length - 1;
          return (
            <Fragment key={node.title}>
              <m.div
                className="flex-1 rounded-xl border border-border bg-background/40 p-5"
                animate={
                  reduce ? undefined : { boxShadow: ["0 0 0 0 rgba(34,211,238,0)", "0 0 0 4px rgba(34,211,238,0)", "0 0 0 0 rgba(34,211,238,0)"] }
                }
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 1.05,
                }}
              >
                <span
                  aria-hidden
                  className="mb-4 grid size-11 place-items-center rounded-md bg-[image:var(--vn-grad-brand)] text-white"
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-violet-bright">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-heading">
                  {node.title}
                </h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">
                  {node.body}
                </p>
              </m.div>

              {!last && (
                <div className="relative h-8 w-full shrink-0 lg:h-16 lg:w-16">
                  {/* base line — vertical on mobile, horizontal on desktop */}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,var(--vn-border-strong),transparent)] lg:left-0 lg:top-1/2 lg:h-px lg:w-full lg:-translate-y-1/2 lg:translate-x-0 lg:bg-[linear-gradient(90deg,transparent,var(--vn-border-strong),transparent)]"
                  />
                  {/* Traveling pulse — small bright dot with trailing glow */}
                  {!reduce && (
                    <m.span
                      aria-hidden
                      className="absolute top-1/2 hidden -translate-y-1/2 lg:block"
                      style={{ marginLeft: -5 }}
                      initial={{ left: "0%", opacity: 0 }}
                      animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.7,
                      }}
                    >
                      <span className="block size-2.5 rounded-full bg-cyan shadow-[0_0_12px_3px_rgba(34,211,238,0.7),0_0_24px_8px_rgba(34,211,238,0.25)]" />
                    </m.span>
                  )}
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </AccentSurface>
  );
}
