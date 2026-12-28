"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

/**
 * V2 FAQ — "Paper & Press".
 *
 * Radix Accordion supplies the keyboard behaviour and aria wiring. The visual
 * treatment is a bordered table rather than a stack of cards: each row is a
 * 2px rule, and the open/closed affordance is a drawn plus that rotates into a
 * minus, matching the border weight exactly.
 *
 * `type="single" collapsible` keeps one answer open at a time, so the section
 * height stays predictable and the page never jumps far on click.
 */
export interface FaqEntry {
  question: string;
  answer: string;
}

export function Faq({
  items,
  className,
  idPrefix = "faq",
}: {
  items: readonly FaqEntry[];
  className?: string;
  idPrefix?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("border-t-2 border-vb-ink", className)}
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.question}
          value={`${idPrefix}-${i}`}
          className="border-b-2 border-vb-ink"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="group/faq flex flex-1 items-start justify-between gap-6 py-6 text-left transition-colors duration-[var(--vb-dur-fast)]">
              <span className="vb-h3 pr-2">{item.question}</span>
              <PlusMinus />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-vb-accordion-up data-[state=open]:animate-vb-accordion-down">
            <p className="max-w-[68ch] pb-7 pr-10 text-vb-body">{item.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

/**
 * Drawn +/− toggle. Two 2px bars in a bordered square; the vertical bar
 * collapses when the row opens. An SVG icon would carry its own stroke weight
 * and never quite match the surrounding rules.
 */
function PlusMinus() {
  return (
    <span
      aria-hidden
      className="relative mt-0.5 grid size-8 shrink-0 place-items-center border-2 border-vb-ink transition-colors duration-[var(--vb-dur-fast)] group-hover/faq:bg-vb-ink group-data-[state=open]/faq:bg-vb-ink"
    >
      <span className="absolute h-[2px] w-3.5 bg-vb-ink transition-colors duration-[var(--vb-dur-fast)] group-hover/faq:bg-vb-paper group-data-[state=open]/faq:bg-vb-paper" />
      {/* `scale`, not `transform`: Tailwind v4's `scale-y-0` writes the
          individual `scale` property, which `transition-transform` does not
          cover on its own. */}
      <span className="absolute h-3.5 w-[2px] bg-vb-ink transition-[scale,background-color] duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/faq:bg-vb-paper group-data-[state=open]/faq:scale-y-0 group-data-[state=open]/faq:bg-vb-paper" />
    </span>
  );
}
