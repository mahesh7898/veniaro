import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Small rounded icon container used above card titles. Glass fill, hairline
 * border, and a violet-tinted icon — quietly technical.
 */
export function Chip({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "mb-6 grid size-11 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.6} />
    </span>
  );
}
