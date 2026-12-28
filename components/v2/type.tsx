import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * V2 typography primitives — "Paper & Press".
 *
 * Each component is a thin wrapper over one class in styles/brutal.css, so the
 * hierarchy is defined once in CSS and cannot be re-invented inline. Level and
 * semantic tag are separate props: a section can be visually `h2` while being
 * an `<h3>` in the outline, which keeps headings honest for screen readers and
 * for answer engines parsing the document structure.
 */

type Level = "display" | "h1" | "h2" | "h3";

const LEVEL_CLASS: Record<Level, string> = {
  display: "vb-display",
  h1: "vb-h1",
  h2: "vb-h2",
  h3: "vb-h3",
};

export function Heading({
  children,
  level = "h2",
  as,
  className,
}: {
  children: ReactNode;
  level?: Level;
  as?: ElementType;
  className?: string;
}) {
  const Tag: ElementType = as ?? (level === "display" ? "h1" : level);
  return <Tag className={cn(LEVEL_CLASS[level], className)}>{children}</Tag>;
}

/** Standfirst copy sitting directly under a heading. */
export function Lead({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn("vb-lead", className)}>{children}</Tag>;
}

/**
 * Compact mono eyebrow. Optionally prefixed with an ordinal so section
 * markers read as a numbered index rather than decoration.
 */
export function SectionLabel({
  children,
  index,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  index?: string;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={cn("vb-label flex items-center gap-3", className)}>
      {index ? (
        <>
          <span className="text-vb-ink">{index}</span>
          <span aria-hidden className="h-[2px] w-6 bg-vb-ink" />
        </>
      ) : null}
      <span>{children}</span>
    </Tag>
  );
}

/** Oversized outlined numeral — 01 / 02 / 03. Purely presentational. */
export function IndexNumeral({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("vb-index block", className)}>
      {value}
    </span>
  );
}

/** Small bordered mono tag — service categories, tech names, statuses. */
export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn("vb-tag", className)}>{children}</span>;
}

/**
 * A wrapping row of tags. Always a `<ul>`: these are lists of named things —
 * tools, automated tasks, growth services — and a screen reader announcing
 * "list, 7 items" is the useful part.
 *
 * Exists because the same `flex flex-wrap gap-2.5` + `<li><Tag>` pair had been
 * written out at four call sites across the three service routes. The gap is
 * the one design decision here, which is why it lives in one place now.
 */
export function TagList({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
