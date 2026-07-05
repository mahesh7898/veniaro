import type { CSSProperties, ReactNode } from "react";
import type { AccentKey } from "@/constants/site";
import { cssVars } from "@/lib/css";
import { cn } from "@/lib/utils";

/** Map each accent key to its CSS variable (hue). */
const ACCENT_VAR: Record<AccentKey, string> = {
  violet: "var(--vn-violet)",
  blue: "var(--vn-blue)",
  indigo: "var(--vn-indigo)",
  cyan: "var(--vn-cyan)",
};

/**
 * A dark glass panel carrying a tinted accent glow — the restrained,
 * AI-first replacement for the old saturated color fills. Sets `--vn-accent`
 * so children (gradient text, ticks, glows) can reference the section hue.
 */
export function AccentSurface({
  accent,
  className,
  children,
  style,
}: {
  accent: AccentKey;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("vn-accent-surface text-foreground", className)}
      style={{ ...cssVars({ "--vn-accent": ACCENT_VAR[accent] }), ...style }}
    >
      {children}
    </div>
  );
}

export { ACCENT_VAR };
