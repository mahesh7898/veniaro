"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_OUT } from "@/lib/motion";

/**
 * V2 scroll reveal.
 *
 * One movement, used everywhere: a short rise with a fade, played once. No
 * scale, no blur, no rotation — the brief rules out decorative motion, so the
 * reveal exists only to establish reading order as a section enters.
 *
 * Two things here are load-bearing and easy to undo by accident.
 *
 * **`data-reveal` is not decoration.** framer-motion resolves `initial` into an
 * inline `style` on the first render, server included, so the HTML for most of
 * this site ships at `opacity: 0`. If the JS chunk never arrives, four of five
 * routes are a header and a footer with nothing between them. `styles/brutal.css`
 * force-shows `[data-reveal]` under `@media (scripting: none)`, and
 * `app/(site)/layout.tsx` carries a `<noscript>` twin of that rule for engines
 * that do not support the query. The attribute is the hook both rely on.
 *
 * **Reduced motion switches the animation off, not the element.** An earlier
 * version returned a plain `<div>` instead of `m.div`, which is a change of
 * element type at the same position: React unmounted and remounted the entire
 * subtree the moment the query resolved, discarding FlowDiagram's active step,
 * the FAQ's open panel, a playing video and the user's focus. Same tag either
 * way; only the props differ.
 */
export function Reveal({
  children,
  delay = 0,
  distance = 18,
  className,
  as = "div",
}: {
  children: ReactNode;
  /** Seconds. Use for a manual 2–3 item cascade; prefer RevealGroup beyond that. */
  delay?: number;
  distance?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduceMotion = usePrefersReducedMotion();
  const Tag = m[as];

  return (
    <Tag
      data-reveal
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.55, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Staggered variant for lists. The parent orchestrates; each child inherits its
 * delay from the parent's `staggerChildren`, so adding an item never means
 * re-tuning hardcoded delays.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol";
}) {
  const reduceMotion = usePrefersReducedMotion();
  const Tag = m[as];

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, margin: "-12% 0px -8% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: 0.04 } },
      }}
    >
      {children}
    </Tag>
  );
}

/** Child of a RevealGroup. Must be inside one, or it will never animate in. */
export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const reduceMotion = usePrefersReducedMotion();
  const Tag = m[as];

  return (
    <Tag
      // Only the leaf carries the attribute: the group's own variants set no
      // opacity, so it is the items that ship hidden.
      data-reveal
      className={className}
      variants={
        reduceMotion
          ? undefined
          : {
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: EASE_OUT },
              },
            }
      }
    >
      {children}
    </Tag>
  );
}
