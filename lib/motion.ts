import type { Variants, Transition } from "framer-motion";

/** Shared easing curve — soft-out, matches --vn-ease. */
export const EASE_VN = [0.22, 1, 0.36, 1] as const;
/** Luxurious settle — long tail, matches --vn-ease-out. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** V2 "Paper & Press" snap — instant departure, hard stop. Matches --vb-ease-snap. */
export const EASE_SNAP = [0.2, 0, 0, 1] as const;

export const DURATION = {
  micro: 0.2,
  std: 0.34,
  reveal: 0.72,
} as const;

export const transition: Transition = {
  duration: DURATION.reveal,
  ease: EASE_OUT,
};

/** Fade + rise, used by <Reveal />. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition,
  },
};

/** Parent that staggers its children by 90ms. */
export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition },
};

/* -------------------------------------------------------------------------
   Reveal variants — all GPU-cheap (transform + opacity), except `blur`
   which animates `filter` briefly on entrance only.
   ------------------------------------------------------------------------- */

/** Enters from the right, settling left. */
export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: 44 },
  visible: { opacity: 1, x: 0, transition },
};

/** Enters from the left, settling right. */
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: -44 },
  visible: { opacity: 1, x: 0, transition },
};

/** Soft focus-in. Blur is animated once on entrance, then dropped. */
export const blurRevealVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { ...transition, duration: 0.7 },
  },
};

/** Scale-in. */
export const zoomRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition },
};

export type RevealVariant =
  | "fade-up"
  | "slide-left"
  | "slide-right"
  | "blur"
  | "zoom";

export const REVEAL_VARIANTS: Record<RevealVariant, Variants> = {
  "fade-up": revealVariants,
  "slide-left": slideLeftVariants,
  "slide-right": slideRightVariants,
  blur: blurRevealVariants,
  zoom: zoomRevealVariants,
};

/** Word-level text reveal — a rising mask, staggered per word. */
export const textRevealParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
};

export const textRevealWord: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.6, ease: EASE_VN },
  },
};

/** Default viewport config for whileInView reveals. */
export const viewportOnce = { once: true, margin: "-10% 0px -10% 0px" } as const;

/**
 * Indexed fade-up for orchestrated on-mount entrances (e.g. the hero column).
 * Drive with `custom={i}` so each element inherits a staggered delay.
 */
export const fadeUpCustom: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_VN, delay: 0.1 + i * 0.09 },
  }),
};
