import Link from "next/link";
import type { ReactNode } from "react";
import { IndexNumeral, Tag, TagList } from "@/components/v2/type";
import { cn } from "@/lib/utils";

/**
 * V2 cards — "Paper & Press".
 *
 * Every card is the same object: a 2px ink frame on paper with a hard offset
 * shadow. Variation comes from what is inside it, never from a new border
 * weight, radius or fill. `interactive` adds the soft press lift; use it only
 * when the whole card is a link, so hover always means "this is clickable".
 */

export function Card({
  children,
  className,
  interactive = false,
  flat = false,
  as: Wrapper = "div",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  /** Border only, no shadow — for dense grids where stacked shadows get noisy. */
  flat?: boolean;
  as?: "div" | "li" | "article";
}) {
  return (
    <Wrapper
      className={cn(
        flat ? "vb-frame-flat" : "vb-frame-sm",
        interactive && "vb-press-soft",
        className,
      )}
    >
      {children}
    </Wrapper>
  );
}

/**
 * The homepage's three-capability card. The whole card is the link — the
 * trailing label is an affordance, not a second target — so there is exactly
 * one tab stop per capability.
 */
export function CapabilityCard({
  index,
  title,
  description,
  points,
  href,
  cta,
  as = "li",
  className,
}: {
  index: string;
  title: string;
  description: string;
  points: readonly string[];
  href: string;
  cta: string;
  /** Drop to `div` when the card is already inside a list item (e.g. a Reveal). */
  as?: "div" | "li";
  className?: string;
}) {
  return (
    <Card
      as={as}
      interactive
      className={cn("group/card relative flex flex-col p-6 md:p-8", className)}
    >
      <Link href={href} className="absolute inset-0 z-10" aria-label={cta}>
        <span className="sr-only">{cta}</span>
      </Link>

      <IndexNumeral value={index} />
      <h3 className="vb-h2-card mt-6">{title}</h3>
      <p className="mt-4 text-vb-body">{description}</p>

      <ul className="mt-6 grid gap-0 border-t-2 border-vb-ink">
        {points.map((point) => (
          <li
            key={point}
            className="vb-meta border-b-2 border-vb-ink py-3 uppercase leading-relaxed tracking-[0.09em] text-vb-muted last:border-b-0"
          >
            {point}
          </li>
        ))}
      </ul>

      <p className="vb-label mt-auto flex items-center gap-2 pt-7 text-vb-ink">
        {cta}
        <span
          aria-hidden
          className="transition-transform duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/card:translate-x-1"
        >
          &rarr;
        </span>
      </p>
    </Card>
  );
}

/**
 * Plain value proposition card — a short title and a claim we can actually
 * stand behind. Deliberately has no number, icon or metric slot, so it cannot
 * become a home for invented statistics.
 */
export function ValueCard({
  title,
  body,
  label,
  as = "li",
  className,
}: {
  title: string;
  body: string;
  label?: string;
  /** Drop to `div` when the card is already inside a list item (e.g. a Reveal). */
  as?: "div" | "li";
  className?: string;
}) {
  return (
    <Card as={as} flat className={cn("flex flex-col p-6", className)}>
      {label ? (
        <p className="vb-label mb-5 text-vb-ink">{label}</p>
      ) : null}
      <h3 className="vb-h3">{title}</h3>
      <p className="mt-3 text-vb-small text-vb-body">{body}</p>
    </Card>
  );
}

/**
 * Numbered process step. Rendered as a bordered row rather than a card so a
 * five-step sequence reads as one continuous table instead of five islands.
 */
export function ProcessStep({
  index,
  title,
  body,
  meta,
  as: Wrapper = "li",
}: {
  index: string;
  title: string;
  body: string;
  meta?: string;
  /** Drop to `div` when the row is already inside a list item (e.g. a Reveal). */
  as?: "li" | "div";
}) {
  return (
    <Wrapper className="grid gap-x-6 gap-y-3 border-b-2 border-vb-ink py-7 md:grid-cols-[6rem_minmax(0,20rem)_minmax(0,1fr)] md:items-baseline">
      <IndexNumeral value={index} className="md:pt-1" />
      <h3 className="vb-h3">{title}</h3>
      <div>
        <p className="text-vb-body">{body}</p>
        {/* `.vb-meta`, not `.vb-label`. These are sentences — "Output — scope,
            priorities, a plan with dates" is 44 characters — and `.vb-label`
            set them in 0.7rem uppercase mono at 0.16em tracking, which is a
            treatment for scanning a two-word tag, not for reading a clause.
            `.vb-meta` exists in styles/brutal.css for exactly this case. */}
        {meta ? (
          <p className="vb-meta mt-3 tracking-[0.06em] text-vb-muted">{meta}</p>
        ) : null}
      </div>
    </Wrapper>
  );
}

/**
 * Numbered term row — `01 | Term | Explanation`.
 *
 * Three sections are the same table: the homepage's "what you can hold us to",
 * `/applications`' non-negotiables, and `/ai-automation`'s guardrails. All
 * three iterate a `{ term, body }` list inside a `RevealGroup`, and all three
 * had written this grid out by hand, which is how the middle column ended up
 * 20rem on one page and 16rem on the other two.
 *
 * Resolved to 20rem for all three. The homepage's terms are whole clauses
 * ("You see it before it is built") where the other two are noun phrases
 * ("Audit trail"), which is why the widths diverged — but the longest string on
 * each side is within a character of the other (32 vs 31), so one column serves
 * both, and at 16rem the homepage's clauses wrapped to two lines while the
 * ordinal beside them stayed on one. The body column still gets the majority of
 * a 1320px container.
 *
 * Like `ProcessStep`, this is the row only — the call site keeps its own
 * `RevealGroup`/`RevealItem` so the stagger stays visible where it is chosen.
 */
export function TermRow({
  index,
  term,
  body,
  as: Wrapper = "li",
}: {
  /** Already formatted — call sites pass `String(i + 1).padStart(2, "0")`. */
  index: string;
  term: string;
  body: string;
  /** Drop to `div` when the row is already inside a list item (e.g. a Reveal). */
  as?: "li" | "div";
}) {
  return (
    <Wrapper className="grid gap-x-8 gap-y-2 border-b-2 border-vb-ink py-5 md:grid-cols-[4rem_minmax(0,20rem)_minmax(0,1fr)] md:items-baseline">
      <span className="vb-label">{index}</span>
      <h3 className="vb-h3">{term}</h3>
      <p className="text-vb-small text-vb-body">{body}</p>
    </Wrapper>
  );
}

/**
 * One layer of a toolchain table — `Label | tags…`.
 *
 * `/applications` and `/ai-automation` both close with a "Toolchain" section
 * built from an identical row, so it is defined once. Wider label column than
 * `TermRow` (14rem vs 4rem + 16rem) because there is no ordinal here and the
 * tags need the room to wrap.
 */
export function StackRow({
  label,
  items,
  as: Wrapper = "li",
}: {
  label: string;
  items: readonly string[];
  /** Drop to `div` when the row is already inside a list item (e.g. a Reveal). */
  as?: "li" | "div";
}) {
  return (
    <Wrapper className="grid gap-x-8 gap-y-4 border-b-2 border-vb-ink py-6 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:items-baseline">
      <h3 className="vb-h3">{label}</h3>
      <TagList items={items} />
    </Wrapper>
  );
}

/**
 * Selected-work slot.
 *
 * Veniaro has no published case studies yet and the brief forbids inventing
 * them, so this renders an honest, structurally complete placeholder: the
 * layout a real project will occupy, labelled as forthcoming. When a real
 * project exists, pass `title`/`summary`/`href` and it becomes a live card.
 */
export function WorkCard({
  discipline,
  title,
  summary,
  href,
}: {
  discipline: string;
  title?: string;
  summary?: string;
  href?: string;
}) {
  const placeholder = !title;

  const inner = (
    <>
      <div className="flex items-center justify-between gap-4">
        <Tag>{discipline}</Tag>
        {placeholder ? <span className="vb-label">In progress</span> : null}
      </div>

      {/* Reserved media area. A flat well rather than a fake screenshot — the
          brief rules out decorative UI that implies work we have not shipped. */}
      <div
        aria-hidden
        className="vb-colguides mt-6 aspect-[16/10] w-full border-2 border-vb-ink bg-vb-paper-3"
      />

      <h3 className="vb-h3 mt-6">
        {title ?? "Case study in preparation"}
      </h3>
      <p className="mt-3 text-vb-small text-vb-body">
        {summary ??
          "We publish a project only once the client has approved the numbers behind it."}
      </p>
    </>
  );

  if (href && title) {
    return (
      <Card as="li" interactive className="group/card relative flex flex-col p-6">
        <Link href={href} className="absolute inset-0 z-10" aria-label={title} />
        {inner}
      </Card>
    );
  }

  return (
    <Card as="li" flat className="flex flex-col p-6">
      {inner}
    </Card>
  );
}
