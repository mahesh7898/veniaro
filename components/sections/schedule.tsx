"use client";

import { useInView } from "react-intersection-observer";
import { Section } from "@/components/primitives/section";
import { SCHEDULE_SECTION } from "@/constants/content";

/**
 * Scheduling section. The Cal.com iframe is only mounted once the section
 * scrolls into view, keeping it off the critical path (perf).
 */
export function Schedule() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "200px" });

  return (
    <Section id="schedule" eyebrow={SCHEDULE_SECTION.eyebrow} title={SCHEDULE_SECTION.title}>
      <p className="-mt-6 mb-10 max-w-xl text-[1.02rem] text-muted">{SCHEDULE_SECTION.body}</p>
      <div
        ref={ref}
        className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-ink-800"
      >
        {inView ? (
          <iframe
            src={SCHEDULE_SECTION.calUrl}
            title="Book an introduction call with Veniaro"
            className="size-full"
            loading="lazy"
          />
        ) : (
          <div className="grid size-full place-items-center text-muted">
            <span className="font-mono text-sm">Loading scheduler…</span>
          </div>
        )}
      </div>
    </Section>
  );
}
