import type { ReactNode } from "react";
import { AccentSurface } from "@/components/primitives/accent-surface";
import type { Pillar } from "@/constants/content";
import { cn } from "@/lib/utils";

/**
 * Numbered pillar slab — oversized gradient index, text left, media/points
 * right, on a dark glass panel with an accent glow. The signature service block.
 */
export function Slab({
  pillar,
  media,
  className,
}: {
  pillar: Pillar;
  media?: ReactNode;
  className?: string;
}) {
  return (
    <AccentSurface
      accent={pillar.accent}
      className={cn(
        "grid gap-8 rounded-xl p-8 shadow-[var(--vn-shadow-glass)] md:grid-cols-2 md:p-12",
        className,
      )}
    >
      {/* Accent glow bleeding from the top-right corner */}
      <div
        aria-hidden
        className="vn-glow absolute -right-16 -top-24 size-64 opacity-70"
      />

      <div className="relative flex flex-col">
        <span className="vn-grad-text font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-none">
          {pillar.index}
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-heading">
          {pillar.title}
        </h3>
        <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-muted">
          {pillar.body}
        </p>
      </div>

      <div className="relative flex flex-col justify-end gap-3">
        {media}
        <ul className="flex flex-col gap-2">
          {pillar.points.map((p) => (
            <li
              key={p}
              className="flex items-center gap-3 border-t border-border py-3 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-foreground"
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: "var(--vn-accent)" }}
              />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </AccentSurface>
  );
}
