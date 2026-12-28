import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * V2 layout primitives — "Paper & Press".
 *
 * Three pieces of vocabulary, nothing more: a Container that owns horizontal
 * gutters, a Section that owns vertical rhythm, and a Rule that draws the
 * heavy separator. Every V2 page composes from these so spacing cannot drift
 * page to page.
 *
 * Server components by design — no state, no motion.
 */

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** `wide` drops the max-width cap for full-bleed editorial rows. */
  width?: "default" | "narrow" | "wide";
  as?: ElementType;
}

export function Container({
  children,
  className,
  width = "default",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-[var(--vb-gutter)]",
        width === "default" && "max-w-[var(--vb-container)]",
        width === "narrow" && "max-w-[820px]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /**
   * `paper` is the default canvas, `recessed` the alternating band, and
   * `ink` a full-bleed dark panel. `ink` applies `.vb-inverse`, which
   * re-points the token set so borders and hard shadows flip automatically.
   */
  tone?: "paper" | "recessed" | "ink";
  /** Draw a 2px ink rule along the top edge. */
  divided?: boolean;
  as?: ElementType;
}

export function Section({
  children,
  className,
  id,
  tone = "paper",
  divided = false,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative py-[var(--vb-section-y)]",
        // Anchored sections only: the header is sticky, so a deep link would
        // otherwise park the heading underneath it.
        id && "scroll-mt-28",
        tone === "paper" && "bg-vb-paper",
        tone === "recessed" && "bg-vb-paper-2",
        tone === "ink" && "vb-inverse",
        divided && "border-t-2 border-vb-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Heavy horizontal separator. `hair` for internal, low-weight divisions. */
export function Rule({
  className,
  weight = "heavy",
}: {
  className?: string;
  weight?: "heavy" | "hair";
}) {
  return (
    <hr
      className={cn(weight === "heavy" ? "vb-rule" : "vb-rule-hair", className)}
    />
  );
}
