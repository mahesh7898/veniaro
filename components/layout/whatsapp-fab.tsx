"use client";

import { useRef, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/constants/site";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Floating WhatsApp CTA. Bottom-right, glassmorphism, soft green glow, and
 * the full set of premium interactions: float, pulse, magnetic hover, ripple
 * on click, and a slide-in tooltip. Reduced-motion is honored — every
 * looping animation is gated by `usePrefersReducedMotion` so the button
 * becomes a static, accessible link.
 */
export function WhatsAppFab() {
  const reduce = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  // Magnetic hover — only on devices with a fine pointer AND no reduced
  // motion preference. Inline (not <Magnetic/>) because the FAB is a single
  // fixed-position element with a different wrapper.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 250, damping: 20, mass: 0.6 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Strength is intentionally small — the button is small.
    x.set((e.clientX - (r.left + r.width / 2)) * 0.12);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.12);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7"
      // Sit above all page content but below the mobile menu (also z-50).
      // The menu uses a full-screen overlay so the FAB is naturally hidden
      // behind it on mobile when the menu is open.
    >
      <m.a
        ref={ref}
        href={SITE.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        onMouseMove={onMove}
        onMouseLeave={() => {
          reset();
          setHovered(false);
        }}
        onMouseEnter={() => setHovered(true)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        // Magnetic pull on the whole button.
        style={{ x: sx, y: sy }}
        // Floating motion (always on unless reduced motion).
        animate={
          reduce
            ? undefined
            : { y: [0, -5, 0] }
        }
        transition={
          reduce
            ? undefined
            : { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }
        whileTap={reduce ? undefined : { scale: 0.94 }}
        className="group/fab relative grid size-14 place-items-center sm:size-15"
        data-cursor="hover"
      >
        {/* Pulse halo — radiates outward every 3s */}
        {!reduce && (
          <m.span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#25d366]/55"
            style={{ transformOrigin: "center" }}
            animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeOut",
              repeatDelay: 0.8,
            }}
          />
        )}

        {/* Soft green glow behind the button */}
        <span
          aria-hidden
          className="vn-glow-green pointer-events-none absolute -inset-3"
        />

        {/* The glass + brand-colored button. Border beam for premium feel. */}
        <span
          aria-hidden
          className="absolute inset-0 overflow-hidden rounded-full"
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(120% 120% at 30% 0%, rgba(255,255,255,0.18), transparent 60%), linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.18), 0 14px 40px -10px rgba(37,211,102,0.6), inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
          />
          {/* Subtle inner ring */}
          <span
            className="pointer-events-none absolute inset-[3px] rounded-full"
            style={{
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
            }}
          />
        </span>

        {/* Icon (above the surfaces) */}
        <span className="relative z-10 grid place-items-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
          <MessageCircle
            className="size-6 sm:size-[26px]"
            strokeWidth={1.9}
            fill="currentColor"
          />
        </span>

        {/* Ripple — blooms on click via whileTap. Static fallback when
            reduced motion is on. */}
        {reduce ? null : (
          <m.span
            aria-hidden
            key={hovered ? "h" : "i"}
            className="pointer-events-none absolute inset-0 rounded-full"
            initial={{ scale: 0, opacity: 0.45 }}
            whileTap={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)",
            }}
          />
        )}
      </m.a>

      {/* Tooltip — slides in from the right on hover/focus. */}
      <m.span
        role="tooltip"
        aria-hidden
        initial={false}
        animate={
          hovered
            ? { opacity: 1, x: 0, scale: 1 }
            : { opacity: 0, x: 8, scale: 0.96 }
        }
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-[calc(100%+0.6rem)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[rgba(11,11,15,0.78)] px-3.5 py-2 font-sans text-[0.78rem] font-medium text-foreground shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        Chat with us on WhatsApp
        <span
          aria-hidden
          className="absolute right-[-4px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-r border-white/15 bg-[rgba(11,11,15,0.78)]"
        />
      </m.span>
    </div>
  );
}
