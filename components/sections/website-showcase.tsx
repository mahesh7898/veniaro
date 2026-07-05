"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Lock } from "lucide-react";
import { Tilt } from "@/components/motion/tilt";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/** Featured types cycled in the browser's address bar + hero headline. */
const FEATURED = [
  { label: "Ecommerce Websites", slug: "shop" },
  { label: "Restaurant Websites", slug: "bistro" },
  { label: "Real Estate Websites", slug: "estates" },
  { label: "SaaS Websites", slug: "app" },
  { label: "Clinic Websites", slug: "clinic" },
] as const;

/**
 * Animated browser-frame mockup. A realistic window (chrome + address bar)
 * cycles through website types, rebuilding a tiny gradient "page" for each.
 * 3D tilt on fine pointers; static under reduced motion.
 */
export function WebsiteShowcase() {
  const reduce = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  const active = FEATURED[i];

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % FEATURED.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="relative [perspective:1400px]">
      <div
        aria-hidden
        className="vn-glow absolute inset-x-8 top-10 bottom-6 opacity-70"
      />
      <Tilt glare max={6} className="relative">
        <div className="vn-gradient-ring overflow-hidden rounded-2xl border border-border bg-surface/90 shadow-[var(--vn-shadow-lift)] backdrop-blur-xl">
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-border bg-surface-2/70 px-4 py-3">
            <div className="flex gap-1.5">
              {["#f87171", "#fbbf24", "#34d399"].map((c) => (
                <span
                  key={c}
                  className="size-2.5 rounded-full"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-background/60 px-3 py-1.5">
              <Lock className="size-3 text-muted" strokeWidth={2} />
              <span className="font-mono text-[0.62rem] tracking-[0.04em] text-muted">
                www.
                <AnimatePresence mode="wait">
                  <m.span
                    key={active.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-foreground"
                  >
                    {active.slug}
                  </m.span>
                </AnimatePresence>
                .veniaro.site
              </span>
            </div>
          </div>

          {/* Rendered "page" */}
          <div className="relative h-[300px] overflow-hidden bg-background p-5 md:h-[340px]">
            <AnimatePresence mode="wait">
              <m.div
                key={active.label}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: EASE_VN }}
                className="flex h-full flex-col"
              >
                {/* mini nav */}
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-16 rounded-full bg-[image:var(--vn-grad-brand)]" />
                  <div className="flex gap-2">
                    {[0, 1, 2].map((n) => (
                      <span
                        key={n}
                        className="h-2 w-8 rounded-full bg-surface-3"
                      />
                    ))}
                  </div>
                </div>

                {/* hero block */}
                <div className="mt-6 rounded-lg border border-border bg-surface p-5">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-violet-bright">
                    {active.label}
                  </span>
                  <div className="mt-3 h-3 w-3/4 rounded-full bg-surface-3" />
                  <div className="mt-2 h-3 w-1/2 rounded-full bg-surface-3" />
                  <span className="mt-4 inline-block h-6 w-24 rounded-full bg-[image:var(--vn-grad-brand)]" />
                </div>

                {/* card row */}
                <div className="mt-4 grid flex-1 grid-cols-3 gap-3">
                  {[0, 1, 2].map((n) => (
                    <div
                      key={n}
                      className="rounded-lg border border-border bg-surface p-3"
                    >
                      <span className="block h-12 rounded-md bg-[image:radial-gradient(120%_120%_at_0%_0%,rgba(139,92,246,0.28),transparent_60%),var(--vn-surface-2)]" />
                      <div className="mt-2 h-1.5 w-full rounded-full bg-surface-3" />
                      <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-surface-3" />
                    </div>
                  ))}
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </Tilt>

      {/* Floating stat card */}
      <m.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE_VN, delay: 0.3 }}
        className="absolute -bottom-5 -right-3 z-20 flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-[var(--vn-shadow-soft)] backdrop-blur-xl md:-right-6"
      >
        <span className="vn-grad-text font-display text-lg font-semibold">
          98
        </span>
        <span className="font-mono text-[0.56rem] uppercase leading-tight tracking-[0.12em] text-muted">
          Lighthouse
          <br />
          performance
        </span>
      </m.div>
    </div>
  );
}
