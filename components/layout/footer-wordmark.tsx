"use client";

import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/** Oversized, low-opacity brand logotype that loops horizontally automatically. */
export function FooterWordmark() {
  const reduce = usePrefersReducedMotion();
  const words = Array.from({ length: 4 }, () => "Veniaro");

  return (
    <div className="mt-14 overflow-hidden" aria-hidden>
      <div className="vn-marquee">
        <div
          className="vn-marquee-track"
          style={reduce ? { animation: "none" } : undefined}
        >
          <div className="vn-marquee-content">
            {words.map((word, index) => (
              <span
                key={`left-${index}`}
                className="select-none font-display text-[clamp(3.5rem,14vw,11rem)] font-semibold leading-none tracking-[-0.03em] text-white/[0.035]"
              >
                {word}
              </span>
            ))}
          </div>
          <div className="vn-marquee-content">
            {words.map((word, index) => (
              <span
                key={`right-${index}`}
                className="select-none font-display text-[clamp(3.5rem,14vw,11rem)] font-semibold leading-none tracking-[-0.03em] text-white/[0.035]"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

