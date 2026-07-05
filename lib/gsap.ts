"use client";

import { gsap } from "gsap";

/**
 * GSAP core, imported from one place. Used only by the hero dashboard's
 * mount-intro timeline (lazy-loaded with that component), so GSAP never
 * enters the critical bundle. No ScrollTrigger — scroll-linked motion runs
 * through Framer's `useScroll` instead.
 */
export { gsap };
