import type { ReactNode } from "react";
import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  /** Supporting lead paragraph under the title. */
  lead?: ReactNode;
  /** Optional right-aligned slot beside the title (CTA, meta). */
  aside?: ReactNode;
  /**
   * Convenience for the common outlined header CTA. Renders an outline
   * `Button` in the `aside` slot; ignored when `aside` is provided.
   */
  cta?: { label: string; href: string };
  /** Center the header block (used for focal sections). */
  centered?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * The page's structural unit: consistent vertical rhythm plus the editorial
 * eyebrow → display headline → lead 3-beat. Server component. Whitespace and
 * hierarchy are owned here so every section shares one rhythm.
 */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  aside,
  cta,
  centered = false,
  className,
  children,
}: SectionProps) {
  const asideContent =
    aside ??
    (cta ? (
      <Button asChild variant="outline" arrow>
        <a href={cta.href}>{cta.label}</a>
      </Button>
    ) : null);

  return (
    <section
      id={id}
      className={cn("py-[var(--vn-section-y)] scroll-mt-16", className)}
    >
      <Container>
        {(eyebrow || title) && (
          <Reveal
            className={cn(
              "mb-[var(--vn-block)] flex flex-col gap-8",
              centered
                ? "mx-auto max-w-2xl items-center text-center"
                : "md:flex-row md:items-end md:justify-between",
            )}
          >
            <div className="max-w-2xl">
              {eyebrow && (
                <Eyebrow plain={centered} className="mb-5">
                  {eyebrow}
                </Eyebrow>
              )}
              {title && <h2 className="vn-h2">{title}</h2>}
              {lead && (
                <p className={cn("vn-lead mt-6", centered && "mx-auto")}>{lead}</p>
              )}
            </div>
            {asideContent && <div className="shrink-0">{asideContent}</div>}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
