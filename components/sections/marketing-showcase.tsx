"use client";

import { m } from "framer-motion";
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { ServiceDetails } from "@/components/primitives/service-details";
import { useState } from "react";
import { UgcHero } from "@/components/sections/ugc-hero";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const UGC = [
  {
    src: "/Video/UGC ad 1.mp4",
    poster: "/Video/ad1.webp",
    handle: "@aria.creates",
    title: "Phone case demo",
    duration: "0:15",
    badge: "AI UGC",
    tone: "violet" as const,
  },
  {
    src: "/Video/UGC ad 2.mp4",
    poster: "/Video/ad2.webp",
    handle: "@studio.nox",
    title: "Gift unboxing",
    duration: "0:15",
    badge: "AI UGC",
    tone: "indigo" as const,
  },
  {
    src: "/Video/UGC ad 3.mp4",
    poster: "/Video/ad3.webp",
    handle: "@higgsfield.studio",
    title: "Ballet flats",
    duration: "0:12",
    badge: "AI UGC",
    tone: "blue" as const,
  },
] as const;

/** Compact live-campaign analytics row that sits under the UGC showcase. */
const CAMPAIGNS: {
  name: string;
  channel: string;
  status: "Live" | "Scheduled" | "Paused";
  spend: string;
  conv: number;
  progress: number;
}[] = [
  { name: "Spring Drop · UGC", channel: "Meta Ads", status: "Live", spend: "₹42,800", conv: 312, progress: 78 },
  { name: "Festive Collection", channel: "Google Ads", status: "Live", spend: "₹31,200", conv: 248, progress: 64 },
  { name: "Loyalty Reactivation", channel: "Meta Ads", status: "Scheduled", spend: "₹9,400", conv: 41, progress: 22 },
];

export function MarketingShowcase() {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const active = UGC[index];

  return (
    <div>
      <div className="mx-auto max-w-[288px]">
        <UgcHero key={active.src} {...active} featured />
        <div className="mt-4 flex gap-2" role="group" aria-label="Select a sample ad">
          {UGC.map((ad, i) => (
            <button
              key={ad.src}
              type="button"
              aria-pressed={index === i}
              aria-label={`Ad ${i + 1}: ${ad.title}`}
              onClick={() => setIndex(i)}
              className="h-11 flex-1 rounded-xl border border-border bg-surface text-sm hover:border-violet-bright aria-pressed:border-violet-bright aria-pressed:bg-violet/20 aria-pressed:text-white"
            >
              Ad {i + 1}
            </button>
          ))}
        </div>
      </div>
      <ServiceDetails title="Sample campaign dashboard">
        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-[1.55fr_1fr] sm:gap-4">
          {/* Campaign performance list */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  Campaign performance
                </p>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  {CAMPAIGNS.filter((c) => c.status === "Live").length} live
                </span>
              </div>
              <div className="mt-3.5 flex flex-1 flex-col gap-2.5">
                {CAMPAIGNS.map((c) => {
                  const tone =
                    c.status === "Live"
                      ? "bg-success/15 text-success border-success/30"
                      : c.status === "Scheduled"
                        ? "bg-violet-500/15 text-violet-bright border-violet-500/30"
                        : "bg-white/5 text-muted border-white/10";
                  return (
                    <div
                      key={c.name}
                      className="rounded-xl border border-border bg-surface-2 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[0.78rem] font-semibold text-heading">
                          {c.name}
                        </p>
                        <span
                          className={
                            "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] " +
                            tone
                          }
                        >
                          {c.status}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                        <span>{c.channel}</span>
                        <span>
                          {c.spend} · {c.conv} conv
                        </span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/5">
                        <m.div
                          className="h-full rounded-full bg-[image:var(--vn-grad-brand)]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${c.progress}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </StaggerItem>

          {/* Meta Ads performance widget */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  <BarChart3 className="size-3.5 text-violet-bright" /> Meta Ads
                </span>
                <span className="text-[0.72rem] font-medium text-success">+62%</span>
              </div>

              <div>
                <p className="font-display text-[2.2rem] font-semibold leading-none text-heading">
                  <Counter value={4.8} suffix="x" />
                </p>
                <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">
                  ROAS this month
                </p>
              </div>

              <Sparkline reduce={reduce} />
              <div className="mt-2 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                <span>CTR 5.4%</span>
                <span>CPC ₹6.20</span>
              </div>
            </div>
          </StaggerItem>
        </Stagger>

        <Stagger className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <StaggerItem>
            <div className="flex h-full items-center gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-3.5 shadow-[var(--vn-shadow-card)]">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-violet-bright">
                <Sparkles className="size-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.85rem] font-semibold text-heading">
                  AI creative set
                </p>
                <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  142 assets · 3 channels
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex h-full items-center gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-3.5 shadow-[var(--vn-shadow-card)]">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-violet-bright">
                <TrendingUp className="size-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.85rem] font-semibold text-heading">
                  Auto-optimised
                </p>
                <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  Creative refresh on performance drop
                </p>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </ServiceDetails>
    </div>
  );
}

/** Animated area sparkline for the Meta Ads performance widget. */
function Sparkline({ reduce }: { reduce: boolean }) {
  const pts = "0,26 14,18 28,22 42,12 56,15 70,8 84,12 98,5 112,9 126,3";
  return (
    <svg
      viewBox="0 0 126 30"
      className="mt-3 h-10 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="vn-mkt-spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <m.polyline
        points={pts}
        fill="none"
        stroke="url(#vn-mkt-spark)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
    </svg>
  );
}
