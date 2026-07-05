import type { ReactNode } from "react";
import { AccentSurface } from "@/components/primitives/accent-surface";
import type { AccentKey } from "@/constants/site";
import { cn } from "@/lib/utils";

/**
 * Frame that wraps a device/product mockup on a dark glass panel with an
 * accent glow and a soft gradient ring — the premium "screen in a spotlight."
 */
export function MediaFrame({
  accent,
  className,
  children,
}: {
  accent: AccentKey;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AccentSurface
      accent={accent}
      className={cn(
        "vn-gradient-ring relative rounded-xl p-6 shadow-[var(--vn-shadow-glass)] md:p-8",
        className,
      )}
    >
      <div
        aria-hidden
        className="vn-glow absolute -left-10 top-1/2 size-48 -translate-y-1/2 opacity-60"
      />
      <div className="relative z-10 flex size-full items-center justify-center">
        {children}
      </div>
    </AccentSurface>
  );
}
