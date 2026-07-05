import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small mono, uppercase status badge with a hairline border and an optional
 * leading dot. Used for statuses ("Live", "Beta"), the hero eyebrow badge,
 * and metric chips — one consistent capsule everywhere.
 */
export function Pill({
  children,
  className,
  dot = false,
  dotColor,
  dotClassName,
}: {
  children: ReactNode;
  className?: string;
  /** Render a leading status dot. */
  dot?: boolean;
  /** CSS color for the dot (e.g. an accent var). Falls back to violet. */
  dotColor?: string;
  /** Extra classes for the dot (e.g. a glow shadow). */
  dotClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-foreground",
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden
          className={cn("size-1.5 shrink-0 rounded-full bg-violet-bright", dotClassName)}
          style={dotColor ? ({ background: dotColor } as CSSProperties) : undefined}
        />
      )}
      {children}
    </span>
  );
}
