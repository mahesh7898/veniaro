import type { ReactNode } from "react";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import { cn } from "@/lib/utils";

/**
 * Standard section opener: eyebrow, heading, standfirst, optional action.
 *
 * Exists so no page hand-rolls the spacing between those four things. `as`
 * controls the semantic level independently of `level`, which controls the
 * visual size — a section can look like an h2 while sitting at h3 in the
 * document outline, which keeps the heading order valid on pages that nest.
 */
export function SectionHeader({
  label,
  index,
  heading,
  lead,
  action,
  level = "h2",
  as = "h2",
  align = "start",
  className,
}: {
  label?: string;
  index?: string;
  heading: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  level?: "display" | "h1" | "h2" | "h3";
  as?: "h1" | "h2" | "h3";
  align?: "start" | "between";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "between" &&
          "gap-8 lg:flex lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div className={cn(align === "between" && "lg:max-w-[62ch]")}>
        {label ? <SectionLabel index={index}>{label}</SectionLabel> : null}
        <Heading level={level} as={as} className={cn(label && "mt-6", "max-w-[26ch]")}>
          {heading}
        </Heading>
        {lead ? <Lead className="mt-6 max-w-[58ch]">{lead}</Lead> : null}
      </div>
      {action ? (
        <div className={cn("mt-8", align === "between" && "lg:mt-0 lg:shrink-0")}>
          {action}
        </div>
      ) : null}
    </div>
  );
}
