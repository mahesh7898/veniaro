import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardVariant = "default" | "feature";

/**
 * Surface card.
 * - `default` — dark glass card with a hairline border + resting shadow.
 * - `feature` — accent-tinted panel with a soft brand gradient ring.
 * `interactive` adds the premium lift (transform + border + layered shadow).
 */
export function Card({
  variant = "default",
  interactive = false,
  className,
  children,
}: {
  variant?: CardVariant;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[var(--radius-card)] p-8 md:p-9",
        "shadow-[var(--vn-shadow-card)]",
        variant === "default" && "border border-border bg-surface",
        variant === "feature" &&
          "vn-gradient-ring border border-border bg-surface [background:radial-gradient(130%_110%_at_0%_0%,rgba(139,92,246,0.14),transparent_52%),var(--vn-surface-1)]",
        interactive && "vn-interactive vn-border-beam",
        className,
      )}
      data-cursor={interactive ? "hover" : undefined}
    >
      {children}
    </div>
  );
}
