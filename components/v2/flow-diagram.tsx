"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Flow diagram — the homepage's interactive system visual.
 *
 * Shows how the three capabilities connect into one working system: a site
 * captures a lead, an AI agent handles it, automation moves it through the
 * business, an application runs the operation. It is a diagram, not a fake
 * product screenshot — the brief rules out UI used purely as decoration.
 *
 * Interaction model: the node chain is an ARIA tablist and the detail panel is
 * its tabpanel.
 *
 * It was six independent buttons carrying `aria-pressed`, each its own tab stop,
 * with the panel wrapped in `aria-live="polite"`. Two problems with that.
 * `aria-pressed` describes a toggle that can be on or off independently — these
 * six are one single-select set, so a screen reader announced "not pressed" five
 * times for a group where exactly one member is always chosen. And because the
 * panel was a live region *as well*, selecting a node announced the new detail
 * text and the button's own state change, one after the other.
 *
 * Tabs fix both: `aria-selected` is the right state for "one of these", the
 * panel is associated through `aria-controls`/`aria-labelledby` instead of being
 * shouted, and the six nodes collapse into one tab stop with arrow keys moving
 * between them — which also means the chain no longer costs a keyboard visitor
 * six presses to walk past. Activation follows focus, which the APG recommends
 * when switching panels is cheap; this one is a paragraph of text.
 *
 * Connectors before the selected node carry the accent, so the diagram reads as
 * a path travelled rather than a set of boxes.
 *
 * Nothing animates on its own — no autoplay, no looping pulse.
 */

export interface FlowStep {
  id: string;
  /** Short uppercase node label. Keep to one word where possible. */
  label: string;
  /** Which capability owns this step — shown in the detail panel. */
  kicker: string;
  body: string;
}

export function FlowDiagram({
  steps,
  className,
  ariaLabel = "How a Veniaro system fits together",
}: {
  steps: readonly FlowStep[];
  className?: string;
  ariaLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = steps[activeIndex];

  // Ids have to be stable across the server render and hydration, hence useId.
  const uid = useId();
  const tabId = (i: number) => `${uid}-node-${i}`;
  const panelId = `${uid}-detail`;

  // Roving focus needs the DOM nodes; a ref array keeps that local to the
  // component rather than exposing refs through props.
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * Arrow keys walk the chain, Home/End jump to its ends. Both axes are wired
   * because the chain is a column below `lg` and a row above it, and the layout
   * is decided in CSS — the component cannot know which one the visitor sees.
   */
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const last = steps.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = activeIndex === last ? 0 : activeIndex + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = activeIndex === 0 ? last : activeIndex - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    // Stop ArrowDown/ArrowUp from scrolling the page out from under the widget.
    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  if (!active) return null;

  return (
    <div className={cn("vb-frame-flat", className)}>
      {/* Node chain. Vertical until `lg` so labels never truncate.
          It was `md:flex-row`, but six nodes plus five connectors need roughly
          850px of min-content — `flex-1` does not shrink below that, and the
          paper canvas clips overflow-x, so the last node was silently cut off
          between 768px and ~850px. `min-w-0` on each node wrapper is the
          belt to that braces: it lets the row compress if a future step list
          is longer than this one. */}
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className="flex flex-col items-stretch gap-0 p-5 md:p-6 lg:flex-row lg:items-center"
      >
        {steps.map((step, i) => (
          // `presentation` because a tablist owns tabs: this wrapper only exists
          // to pair each node with its connector, and without the role it sits
          // between the two as an unexpected generic child.
          <div
            key={step.id}
            role="presentation"
            className="flex flex-col items-stretch lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center"
          >
            <button
              type="button"
              role="tab"
              id={tabId(i)}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              aria-selected={i === activeIndex}
              aria-controls={panelId}
              // Roving tabindex: the chain is one stop, not six.
              tabIndex={i === activeIndex ? 0 : -1}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "vb-press w-full border-2 border-vb-ink px-3 py-4 text-center",
                "font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em]",
                i === activeIndex
                  ? "bg-vb-ink text-vb-on-ink shadow-vb-xs"
                  : "bg-vb-paper text-vb-ink shadow-none hover:bg-vb-paper-2",
              )}
            >
              <span className="block text-[0.6rem] tracking-[0.16em] opacity-60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 block">{step.label}</span>
            </button>

            {i < steps.length - 1 ? <Connector traversed={i < activeIndex} /> : null}
          </div>
        ))}
      </div>

      {/* Detail panel. Fixed minimum height so switching nodes never reflows
          the section around it. `tabIndex={0}` because the panel holds no
          focusable content of its own: without a stop, a keyboard visitor could
          select a node and then never reach the text that node revealed. */}
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(activeIndex)}
        tabIndex={0}
        className="min-h-[9.5rem] border-t-2 border-vb-ink bg-vb-paper-3 p-5 md:p-6"
      >
        <p className="vb-label text-vb-ink">{active.kicker}</p>
        <p className="vb-h3 mt-3">{active.label}</p>
        <p className="mt-2 max-w-[68ch] text-vb-small text-vb-body">{active.body}</p>
      </div>
    </div>
  );
}

/**
 * Line + arrowhead between two nodes. Rotates a quarter turn below `lg` so the
 * same element serves the vertical stack.
 */
function Connector({ traversed }: { traversed: boolean }) {
  return (
    <span
      aria-hidden
      className="flex items-center justify-center self-center py-2 lg:px-2 lg:py-0"
    >
      <span className="flex rotate-90 items-center lg:rotate-0">
        <span
          className={cn(
            "block h-[2px] w-4 transition-colors duration-[var(--vb-dur)] lg:w-5",
            traversed ? "bg-vb-accent" : "bg-vb-ink",
          )}
        />
        <span
          className={cn(
            "block size-0 border-y-[5px] border-l-[7px] border-y-transparent transition-colors duration-[var(--vb-dur)]",
            traversed ? "border-l-vb-accent" : "border-l-vb-ink",
          )}
        />
      </span>
    </span>
  );
}
