import { ChevronRight, ImageIcon, Plus } from "lucide-react";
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

/** The three output formats each generated image is ready for. */
const SHOWCASE_FRAMES = [
  { label: "Instagram", ratio: "aspect-[4/5]", span: true },
  { label: "Ecommerce", ratio: "aspect-square", span: false },
  { label: "Catalogue", ratio: "aspect-square", span: false },
] as const;

/**
 * 6 — AI Image Generation. Virtual try-on for retail: three empty showcase
 * frames (deliberately image-free — placeholders to be filled manually),
 * the in-store workflow, and the highlight set.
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
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="slide-right">
          {/* Three empty showcase containers — placeholders only, no images. */}
          <div className="relative [perspective:1400px]">
            <div aria-hidden className="vn-glow absolute inset-6 opacity-60" />
            <div className="relative grid grid-cols-2 gap-4">
              {SHOWCASE_FRAMES.map((frame) => (
                <div
                  key={frame.label}
                  className={
                    frame.span
                      ? "row-span-2 " + frame.ratio
                      : frame.ratio
                  }
                >
                  <div className="vn-border-beam group flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[color:var(--vn-border-strong)] bg-surface/50 p-5 text-center shadow-[var(--vn-shadow-glass)] transition-colors hover:bg-surface">
                    <span
                      aria-hidden
                      className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2 text-violet-bright"
                    >
                      <ImageIcon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-[0.92rem] font-semibold text-heading">
                      {frame.label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                      <Plus className="size-3" /> Add image
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div>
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

          {/* Workflow */}
          <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3">
            {IMAGE_FLOW.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-2">
                <span className="rounded-md border border-border bg-surface-2 px-3 py-1.5 text-[0.8rem] font-medium text-foreground">
                  {step}
                </span>
                {i < IMAGE_FLOW.length - 1 && (
                  <ChevronRight
                    aria-hidden
                    className="size-3.5 text-violet-bright"
                  />
                )}
              </span>
            ))}
          </div>

          {/* Highlights */}
          <div className="mt-8 border-t border-border pt-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="vn-eyebrow">Highlights</p>
              <Pill dot>No prompt required</Pill>
              <Pill dot>No changing room</Pill>
            </div>
            <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              <CheckList items={IMAGE_HIGHLIGHTS.slice(0, half)} />
              <CheckList items={IMAGE_HIGHLIGHTS.slice(half)} />
            </div>
          </div>

          <div className="mt-9">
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
