"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Veniaro AI — the character.
 *
 * Drawn from the Minimal Bot reference sheet: off-white shell, deep black
 * display, two vertical neon-lime bars for eyes, dark side pods, a small body
 * carrying the Veniaro V. The expression vocabulary is the sheet's own — bars
 * for idle, closed arcs for a blink, three dots for thinking, a waveform for
 * speaking, upward arcs for happy, plus sparks and a ring for attention.
 *
 * Two deliberate departures from the reference, both so it belongs to this site
 * rather than sitting on top of it:
 *
 * 1. **Flat vector, not a 3D render.** The reference is glossy with soft
 *    highlights. This is one flat fill per part with a 2px ink outline — the
 *    same pen as every card, rule and frame in the system. It also stays legible
 *    at the 28px size the sheet asks for, where a photographic render turns to
 *    mush, and it costs one inline SVG instead of an image request.
 * 2. **Round, in a zero-radius system.** The shell is an ellipse because that is
 *    the character's shape, not a corner radius. The rule that nothing is
 *    rounded governs UI chrome — cards, buttons, inputs — and those all stay
 *    hard-edged around it.
 *
 * Personality is carried by the eyes and by timing, per the brief. The body
 * never bounces on its own: the only looping motion is a slow breathe and an
 * occasional blink, and both stop under `prefers-reduced-motion`. Everything
 * animates in CSS (see the bot block in styles/brutal.css) rather than through
 * framer-motion, so there is no JS running per frame and no re-render to trigger
 * — which is also why this component takes no props beyond its state.
 */
export type BotState =
  /** Default. Slow breathe, occasional blink. */
  | "idle"
  /** Pointer is on the widget. Sparks, lime ring, eyes widen. */
  | "attention"
  /** Pressed, 200–400ms, before the panel opens. */
  | "wake"
  /** Request in flight. Three dots replace the eyes. */
  | "thinking"
  /** A reply just landed. Eyes pulse once. */
  | "responding"
  /** Reserved for voice input. Lime ring pulses, eyes attentive. */
  | "listening"
  /** Reserved for voice output. Waveform replaces the eyes. */
  | "speaking"
  /** An action succeeded. Upward arcs, one small nod. */
  | "happy"
  /** Sitting in the launcher, panel closed. */
  | "minimized";

export function VeniaroBot({
  state = "idle",
  look = 0,
  className,
  title,
}: {
  state?: BotState;
  /**
   * Where the eyes are pointed, −1 (hard left) to 1 (hard right).
   *
   * Set from the pointer's position relative to the widget — see `useBotLook`
   * in components/v2/veniaro-ai.tsx. It is a CSS custom property rather than a
   * transform written by React, so the eyes are smoothed by a CSS transition
   * instead of a re-render per pixel, and `prefers-reduced-motion` can null it
   * out in the same block that stops everything else.
   */
  look?: number;
  className?: string;
  /** Only pass this when the bot is the sole label for its control. */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("vb-bot", `vb-bot--${state}`, className)}
      style={look ? ({ "--bot-look": look } as CSSProperties) : undefined}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      {/* Attention/listening ring. Outside the shell so it never crowds the
          face; hidden until a state calls for it. */}
      <circle className="vb-bot__ring" cx="20" cy="16.5" r="15" strokeWidth="2" />

      {/* Side pods. Solid ink discs — the reference's "ears". */}
      <circle className="vb-bot__pod" cx="5.6" cy="17.5" r="3.1" />
      <circle className="vb-bot__pod" cx="34.4" cy="17.5" r="3.1" />

      {/* Body, drawn before the head so the head overlaps it. */}
      <ellipse
        className="vb-bot__body"
        cx="20"
        cy="31.5"
        rx="7.4"
        ry="5.6"
        strokeWidth="2"
      />
      <circle className="vb-bot__pod" cx="10.4" cy="30.6" r="2.2" />
      <circle className="vb-bot__pod" cx="29.6" cy="30.6" r="2.2" />
      {/* The Veniaro V. Small on purpose — identity, not a logo lockup. */}
      <path
        className="vb-bot__mark"
        d="M17.1 28.4 20 33.2l2.9-4.8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Shell + display. */}
      <ellipse
        className="vb-bot__shell"
        cx="20"
        cy="16.5"
        rx="12.6"
        ry="11.6"
        strokeWidth="2"
      />
      <ellipse className="vb-bot__display" cx="20" cy="16.5" rx="9.2" ry="8.3" />

      {/* --- Eye sets. Exactly one is visible per state. --- */}

      {/* Idle: two vertical bars. */}
      <g className="vb-bot__eyes">
        <rect x="15.1" y="12.4" width="2.7" height="8.2" rx="1.35" />
        <rect x="22.2" y="12.4" width="2.7" height="8.2" rx="1.35" />
      </g>

      {/* Thinking: three dots, stepping left to right. */}
      <g className="vb-bot__dots">
        <circle className="vb-bot__dot" cx="16" cy="16.5" r="1.15" />
        <circle className="vb-bot__dot" cx="20" cy="16.5" r="1.15" />
        <circle className="vb-bot__dot" cx="24" cy="16.5" r="1.15" />
      </g>

      {/* Speaking / listening: a four-bar waveform. */}
      <g className="vb-bot__wave">
        <rect className="vb-bot__bar" x="14.6" y="14" width="2" height="5" rx="1" />
        <rect className="vb-bot__bar" x="18.2" y="12.5" width="2" height="8" rx="1" />
        <rect className="vb-bot__bar" x="21.8" y="13.5" width="2" height="6" rx="1" />
        <rect className="vb-bot__bar" x="25.4" y="15" width="2" height="3" rx="1" />
      </g>

      {/* Happy: two upward arcs. */}
      <g className="vb-bot__smile">
        <path
          d="M14.4 18.4c.9-2.2 3.3-2.2 4.2 0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M21.4 18.4c.9-2.2 3.3-2.2 4.2 0"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Attention sparks, top-right, as on the reference sheet. */}
      <g className="vb-bot__sparks" strokeWidth="1.6" strokeLinecap="round">
        <path d="M32.6 6.2 34.4 4.6" />
        <path d="M34.8 9.1 37 8.6" />
        <path d="M30.4 4.1 31 2" />
      </g>
    </svg>
  );
}
