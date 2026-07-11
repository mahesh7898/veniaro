"use client";

import { m } from "framer-motion";
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { UgcHero } from "@/components/sections/ugc-hero";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Three UGC ad videos from /public/Video. The first is the section's
 * visual hero; the next two are smaller supporting previews.
 */
const UGC = [
  {
    src: "/Video/UGC ad 1.mp4",
    handle: "@aria.creates",
    title: "AI UGC Ad — Summer drop",
    duration: "0:18",
    badge: "Featured · AI UGC",
    tone: "violet" as const,
  },
  {
    src: "/Video/UGC ad 2.mp4",
    handle: "@studio.nox",
    title: "AI Influencer — Gift",
    duration: "0:24",
    badge: "AI UGC",
    tone: "indigo" as const,
  },
  {
    src: "/Video/UGC ad 3.mp4",
    handle: "@higgsfield.studio",
    title: "AI Lifestyle Ad — GRWM",
    duration: "0:30",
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

/**
 * AI Marketing — a single, cohesive platform showcase. Vertical
 * hierarchy in the left column:
 *
 *   1. Featured UGC video          (dominant)
 *   2. Two supporting UGC videos   (smaller, side-by-side)
 *   3. Performance dashboard       (campaigns + ROAS sparkline)
 *
 * Reads as one premium SaaS surface — "AI Marketing Platform" — not a
 * stack of unrelated cards.
 */
export function MarketingShowcase() {
  const reduce = usePrefersReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      {/* ---- 1. Featured UGC — the dominant visual ---- */}
      <Stagger className="grid grid-cols-1">
        <StaggerItem>
          <UgcHero
            src={UGC[0].src}
            title={UGC[0].title}
            handle={UGC[0].handle}
            duration={UGC[0].duration}
            badge={UGC[0].badge}
            tone={UGC[0].tone}
            featured
          />
        </StaggerItem>
      </Stagger>

      {/* ---- 2. Two supporting UGC previews ---- */}
      <Stagger className="grid grid-cols-2 gap-3 sm:gap-4">
        {UGC.slice(1).map((u) => (
          <StaggerItem key={u.src}>
            <UgcHero
              src={u.src}
              title={u.title}
              handle={u.handle}
              duration={u.duration}
              badge={u.badge}
              tone={u.tone}
            />
          </StaggerItem>
        ))}
      </Stagger>

      {/* ---- 3. Performance dashboard (campaigns + ROAS) ---- */}
      <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-[1.55fr_1fr] sm:gap-4">
        {/* Campaign performance list */}
        <StaggerItem className="h-full">
          <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Campaign performance
              </p>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                {CAMPAIGNS.length} active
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

      {/* ---- 4. AI creative ribbon — keeps platform identity in frame ---- */}
      <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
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
