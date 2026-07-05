"use client";

import { m } from "framer-motion";
import {
  BadgeCheck,
  Building2,
  FileSpreadsheet,
  Globe,
  Instagram,
  MapPin,
  Users,
} from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const SOURCES = [
  { icon: Globe, label: "Websites", count: 412 },
  { icon: MapPin, label: "Google Maps", count: 386 },
  { icon: Building2, label: "Directories", count: 274 },
  { icon: Instagram, label: "Social", count: 212 },
];

const LEADS = [
  { name: "Aarav Textiles", city: "Surat" },
  { name: "Meera Interiors", city: "Ahmedabad" },
  { name: "Kiran Jewellers", city: "Rajkot" },
];

/**
 * Lead-generation preview bento — collection sources, a live lead counter, a
 * verified-leads table, and a CRM/Sheets export panel. Counters animate on
 * scroll; static under reduced motion.
 */
export function MarketingShowcase() {
  const reduce = usePrefersReducedMotion();

  return (
    <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Collection sources */}
      <StaggerItem className="h-full">
        <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
            Collecting from
          </p>
          <div className="mt-4 flex flex-1 flex-col gap-2.5">
            {SOURCES.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright">
                  <s.icon className="size-3.5" strokeWidth={1.8} />
                </span>
                <span className="flex-1 text-[0.8rem] text-foreground">
                  {s.label}
                </span>
                <span className="font-mono text-[0.72rem] text-muted">
                  <Counter value={s.count} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </StaggerItem>

      {/* Leads collected metric */}
      <StaggerItem className="h-full">
        <div className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              <Users className="size-3.5 text-violet-bright" /> Leads
            </span>
            <span className="text-[0.72rem] font-medium text-success">+24%</span>
          </div>
          <div>
            <p className="font-display text-[2.4rem] font-semibold leading-none text-heading">
              <Counter value={1284} />
            </p>
            <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">
              Collected this month
            </p>
          </div>
          <Sparkline reduce={reduce} />
        </div>
      </StaggerItem>

      {/* Verified leads table */}
      <StaggerItem className="h-full">
        <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--vn-shadow-card)]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              Qualified
            </p>
            <BadgeCheck className="size-4 text-success" strokeWidth={1.8} />
          </div>
          <div className="mt-3 flex flex-1 flex-col gap-2">
            {LEADS.map((l) => (
              <div
                key={l.name}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-surface-2 px-3 py-2"
              >
                <span className="size-6 shrink-0 rounded-full bg-[image:var(--vn-grad-brand)]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.78rem] font-medium text-heading">
                    {l.name}
                  </span>
                  <span className="font-mono text-[0.54rem] uppercase tracking-[0.1em] text-muted">
                    {l.city}
                  </span>
                </span>
                <BadgeCheck className="size-3.5 shrink-0 text-success" />
              </div>
            ))}
          </div>
        </div>
      </StaggerItem>

      {/* Export panel */}
      <StaggerItem className="h-full">
        <div className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-border bg-[image:radial-gradient(120%_100%_at_0%_0%,rgba(99,102,241,0.4),transparent_55%),radial-gradient(120%_100%_at_100%_100%,rgba(139,92,246,0.35),transparent_55%),var(--vn-surface-1)] p-5 shadow-[var(--vn-shadow-card)]">
          <span className="w-fit rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
            One-click export
          </span>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-black/25 px-3 py-2.5 backdrop-blur">
              <FileSpreadsheet className="size-4 text-white" strokeWidth={1.8} />
              <span className="text-[0.8rem] font-medium text-white">
                Google Sheets
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-black/25 px-3 py-2.5 backdrop-blur">
              <Building2 className="size-4 text-white" strokeWidth={1.8} />
              <span className="text-[0.8rem] font-medium text-white">
                Your CRM
              </span>
            </div>
          </div>
          <p className="relative text-[0.8rem] font-medium text-white">
            1,284 rows ready to export
          </p>
        </div>
      </StaggerItem>
    </Stagger>
  );
}

/** Animated area sparkline reused from the hero-dashboard treatment. */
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
        <linearGradient id="vn-lead-spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <m.polyline
        points={pts}
        fill="none"
        stroke="url(#vn-lead-spark)"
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
