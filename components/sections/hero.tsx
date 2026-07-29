"use client";

import dynamic from "next/dynamic";
import { m } from "framer-motion";
import { Boxes, Clock, Languages, type LucideIcon } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Pill } from "@/components/primitives/pill";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";
import { Counter } from "@/components/motion/counter";
import { HERO } from "@/constants/content";
import { EASE_VN, fadeUpCustom } from "@/lib/motion";
import { cssVars } from "@/lib/css";

/**
 * The dashboard carries GSAP + a dense Framer-Motion subtree. It is purely
 * decorative (the H1 is the LCP), so we defer it off the critical path and
 * reserve its space with a skeleton to avoid layout shift.
 */
const HeroDashboard = dynamic(
  () => import("@/components/sections/hero-dashboard").then((mod) => mod.HeroDashboard),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="mx-auto h-[420px] w-full max-w-lg animate-pulse rounded-2xl border border-border bg-surface/60"
      />
    ),
  },
);

type Metric = {
  icon: LucideIcon;
  title: string;
  desc: string;
} & ({ value: number; suffix?: string } | { text: string });

/**
 * Premium hero metrics. Numeric values count up once in view; `24/7` stays
 * literal. Each renders as a hover-animated card with a border-beam.
 */
const METRICS: Metric[] = [
  {
    icon: Clock,
    text: "24/7",
    title: "Always Available",
    desc: "Your AI never sleeps.",
  },
  {
    icon: Boxes,
    value: 6,
    suffix: "+",
    title: "AI Solutions",
    desc: "Built for business growth.",
  },
  {
    icon: Languages,
    value: 100,
    suffix: "+",
    title: "Languages",
    desc: "Serve customers worldwide.",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40"
    >
      {/* Ambient brand glows */}
      <div
        aria-hidden
        className="vn-glow absolute -left-32 -top-24 size-[38rem] opacity-50"
        style={cssVars({ "--vn-accent": "var(--vn-violet)" })}
      />
      <div
        aria-hidden
        className="vn-glow absolute -right-40 top-40 size-[34rem] opacity-40"
        style={cssVars({ "--vn-accent": "var(--vn-blue)" })}
      />
      {/* Faint grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* ---- Left: editorial copy ---- */}
          <div>
            <m.div custom={0} variants={fadeUpCustom} initial="hidden" animate="visible">
              <Pill
                dot
                dotClassName="shadow-[0_0_10px_2px_rgba(167,139,250,0.7)]"
                className="gap-2 px-3 py-1.5 whitespace-nowrap"
              >
                <span className="vn-eyebrow !text-[0.55rem] !tracking-[0.1em]">
                  {HERO.eyebrow}
                </span>
              </Pill>
            </m.div>

            <TextReveal
              as="h1"
              text={`${HERO.titleLead} ${HERO.keyword} ${HERO.titleTail}`.trim()}
              gradientWords={[HERO.keyword]}
              animateGradient
              animateOnMount
              delay={0.15}
              className="mt-7 max-w-2xl text-[clamp(2.8rem,5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-heading"
            />

            <m.p
              custom={2}
              variants={fadeUpCustom}
              initial="hidden"
              animate="visible"
              className="mt-8 max-w-md text-[1.08rem] leading-relaxed text-muted"
            >
              {HERO.body}
            </m.p>

            <m.div
              custom={3}
              variants={fadeUpCustom}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <Magnetic>
                <Button asChild variant="primary" arrow size="lg">
                  <a href={HERO.primaryCta.href}>{HERO.primaryCta.label}</a>
                </Button>
              </Magnetic>
              <Button asChild variant="ghost" arrow>
                <a href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</a>
              </Button>
            </m.div>

            {/* Premium metric cards */}
            <m.dl
              custom={4}
              variants={fadeUpCustom}
              initial="hidden"
              animate="visible"
              className="mt-14 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {METRICS.map((m2) => {
                const Icon = m2.icon;
                return (
                  <m.div
                    key={m2.title}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3, ease: EASE_VN }}
                    className="vn-border-beam group rounded-2xl border border-border bg-surface/60 p-4 shadow-[var(--vn-shadow-card)] backdrop-blur-sm"
                  >
                    <span
                      aria-hidden
                      className="grid size-9 place-items-center rounded-lg border border-border bg-surface-2 text-violet-bright transition-colors group-hover:border-[color:var(--vn-border-strong)]"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <dt className="mt-3 font-display text-[1.75rem] font-semibold leading-none text-heading">
                      {"text" in m2 ? (
                        m2.text
                      ) : (
                        <Counter value={m2.value} suffix={m2.suffix} />
                      )}
                    </dt>
                    <dd className="mt-2">
                      <span className="block text-[0.9rem] font-medium text-heading">
                        {m2.title}
                      </span>
                      <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">
                        {m2.desc}
                      </span>
                    </dd>
                  </m.div>
                );
              })}
            </m.dl>
          </div>

          {/* ---- Right: interactive floating AI dashboard ---- */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_VN, delay: 0.1 }}
            className="lg:pl-6"
          >
            <HeroDashboard />
          </m.div>
        </div>
      </Container>
    </section>
  );
}
