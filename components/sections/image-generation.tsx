import { Plus, Sparkles } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CheckList } from "@/components/primitives/check-list";
import { Pill } from "@/components/primitives/pill";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import {
  IMAGE_AUDIENCES,
  IMAGE_FLOW,
  IMAGE_HIGHLIGHTS,
  IMAGE_SECTION,
} from "@/constants/content";

/**
 * 6 — AI Image Generation. A single, contained media block renders the
 * workflow at a glance:
 *
 *   [ Customer ]  +  [ Product ]
 *           ↓
 *   [   AI Result   ]
 *
 * The two source tiles sit side-by-side above the result. The result is
 * wider than either source, but the entire block lives inside one
 * rounded container with a clear, modest footprint — so it never
 * overlaps the right-column features, list or CTA.
 */
export function ImageGeneration() {
  const half = Math.ceil(IMAGE_HIGHLIGHTS.length / 2);

  return (
    <Section
      id="images"
      eyebrow={IMAGE_SECTION.eyebrow}
      title={IMAGE_SECTION.title}
      lead={IMAGE_SECTION.body}
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <Reveal variant="slide-right">
          <Showcase />
        </Reveal>

        <div className="flex flex-col gap-7">
          {/* Audience chips */}
          <ul className="flex flex-wrap gap-2">
            {IMAGE_AUDIENCES.map((a) => (
              <li
                key={a}
                className="rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-[0.8rem] text-foreground"
              >
                {a}
              </li>
            ))}
          </ul>

          {/* Workflow — compact, single-line on desktop, wraps on mobile */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
            {IMAGE_FLOW.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-2">
                <span className="rounded-md border border-border bg-surface-2 px-3 py-1.5 text-[0.8rem] font-medium text-foreground">
                  {step}
                </span>
                {i < IMAGE_FLOW.length - 1 && (
                  <Plus
                    aria-hidden
                    className="size-3.5 text-violet-bright"
                    strokeWidth={2}
                  />
                )}
              </span>
            ))}
          </div>

          {/* Highlights */}
          <div className="border-t border-border pt-6">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="vn-eyebrow">Highlights</p>
              <Pill dot>No prompt required</Pill>
              <Pill dot>No changing room</Pill>
            </div>
            <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              <CheckList items={IMAGE_HIGHLIGHTS.slice(0, half)} />
              <CheckList items={IMAGE_HIGHLIGHTS.slice(half)} />
            </div>
          </div>

          <div>
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={IMAGE_SECTION.cta.href}>{IMAGE_SECTION.cta.label}</a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------------
   Showcase — a single, contained media block.

   Visual hierarchy:
     1. Two equal source tiles (Customer + Product) side-by-side
     2. A small connector pill labelled "AI"
     3. One larger, dominant AI result tile below

   Everything sits inside one rounded container with consistent radius,
   a soft ambient glow, and a bounded aspect — so the section can
   never overflow into the right column.
   --------------------------------------------------------------------- */
function Showcase() {
  return (
    <div className="relative">
      {/* Soft ambient glow behind the result tile */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-80"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 60%, rgba(139,92,246,0.25), transparent 70%)",
        }}
      />

      {/* The single contained media block — no overlap, no overflow. */}
      <div className="rounded-[var(--radius-card)] border border-border bg-surface/60 p-4 shadow-[var(--vn-shadow-glass)] backdrop-blur-sm sm:p-5">
        {/* ---- Row 1: sources side-by-side ---- */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <SourceTile
            src="/image/image 3(character).jpg"
            alt="Customer photo"
            label="Customer"
            tone="violet"
          />
          <SourceTile
            src="/image/image 1(upper clothes).webp"
            alt="Upper clothing"
            label="Upper"
            tone="blue"
          />
          <SourceTile
            src="/image/image 2 (lower clothes).jpg"
            alt="Lower clothing"
            label="Lower"
            tone="indigo"
          />
        </div>

        {/* ---- Connector ---- */}
        <div className="my-4 flex items-center justify-center sm:my-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-bright/30 bg-background/70 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-violet-bright backdrop-blur">
            <Sparkles className="size-3" strokeWidth={1.8} />
            AI
          </span>
        </div>

        {/* ---- Row 2: dominant result ---- */}
        <ResultTile
          src="/image/final image 4.png"
          alt="AI-generated studio result"
        />
      </div>

      {/* Workflow hint — sits directly under the media block. */}
      <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
        <Sparkles className="size-3 text-violet-bright" />
        Customer + Upper + Lower = AI Result
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------
   Source tile — one of the two input images. Same aspect, same radius,
   same border weight as the result. Subtle label, gentle hover lift.
   --------------------------------------------------------------------- */
function SourceTile({
  src,
  alt,
  label,
  tone,
}: {
  src: string;
  alt: string;
  label: string;
  tone: "violet" | "blue" | "indigo";
}) {
  const ring =
    tone === "blue"
      ? "ring-blue-500/20 hover:ring-blue-400/40"
      : tone === "indigo"
        ? "ring-indigo-500/20 hover:ring-indigo-400/40"
        : "ring-violet-500/20 hover:ring-violet-400/40";

  return (
    <div className="aspect-[3/4]">
      <div
        className={
          "group relative h-full w-full overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-[var(--vn-shadow-card)] ring-1 transition-all duration-[var(--vn-dur-std)] ease-vn hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-18px_rgba(139,92,246,0.45)] " +
          ring
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-contain p-1 transition-transform duration-[var(--vn-dur-slow)] ease-vn group-hover:scale-[1.025]"
        />

        {/* Bottom scrim for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />

        {/* Label chip */}
        <span className="absolute left-2.5 top-2.5 z-[1] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
          {label}
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   Result tile — the AI-generated output. Wider than a source tile, but
   bounded by the same container as the sources so the whole block fits.
   --------------------------------------------------------------------- */
function ResultTile({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      <div className="aspect-[4/5] sm:aspect-[4/5]">
        <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-violet-bright/30 bg-surface-2 shadow-[0_24px_60px_-24px_rgba(139,92,246,0.55)] transition-transform duration-[var(--vn-dur-std)] ease-vn hover:-translate-y-0.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-contain p-2 transition-transform duration-[var(--vn-dur-slow)] ease-vn group-hover:scale-[1.015]"
          />

          {/* Bottom scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0" />

          {/* Result chip */}
          <span className="absolute left-3 top-3 z-[1] inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[image:var(--vn-grad-brand)] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.7)]">
            <Sparkles className="size-3" strokeWidth={1.8} />
            AI Result
          </span>
        </div>
      </div>
    </div>
  );
}
