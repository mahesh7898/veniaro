import { ACCENT_VAR } from "@/components/primitives/accent-surface";
import type { AccentKey } from "@/constants/site";
import { cn } from "@/lib/utils";

/**
 * Gradient monogram — the first letter of a name on an accent→blue gradient
 * chip. Decorative (the full name is always shown alongside), so it is marked
 * `aria-hidden`. Shape/size come from `className` (defaults to a square).
 */
export function Monogram({
  name,
  accent,
  className,
}: {
  name: string;
  accent: AccentKey;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 place-items-center rounded-md font-display text-lg font-semibold text-white",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${ACCENT_VAR[accent]}, var(--vn-blue))`,
      }}
    >
      {name.charAt(0)}
    </span>
  );
}
