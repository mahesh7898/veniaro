import { ChevronRight } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { AccentSurface } from "@/components/primitives/accent-surface";
import { Reveal } from "@/components/motion/reveal";
import { AUTOMATION_SECTION, AUTOMATION_STAGES } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/** AI Automation Process — a horizontal, connected pipeline diagram. */
export function AutomationProcess() {
  return (
    <Section
      id="automation"
      eyebrow={AUTOMATION_SECTION.eyebrow}
      title={AUTOMATION_SECTION.title}
      lead={AUTOMATION_SECTION.body}
    >
      <Reveal variant="blur">
        <AccentSurface
          accent="violet"
          className="rounded-2xl p-6 shadow-[var(--vn-shadow-glass)] md:p-10"
        >
          <div
            aria-hidden
            className="vn-glow absolute -right-10 -top-16 size-56 opacity-70"
          />
          <ol className="relative flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
            {AUTOMATION_STAGES.map((stage, i) => {
              const Icon = resolveIcon(stage.icon);
              const last = i === AUTOMATION_STAGES.length - 1;
              return (
                <li
                  key={stage.title}
                  className="flex flex-1 items-center gap-4 lg:flex-col lg:items-start lg:gap-0"
                >
                  <div className="flex-1 rounded-xl border border-border bg-background/40 p-4 lg:w-full">
                    <span
                      aria-hidden
                      className="mb-4 grid size-10 place-items-center rounded-md bg-[image:var(--vn-grad-brand)] text-white"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.8} />
                    </span>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-violet-bright">
                      Step {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-heading">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                      {stage.body}
                    </p>
                  </div>
                  {!last && (
                    <span
                      aria-hidden
                      className="grid shrink-0 place-items-center px-2 text-muted lg:h-full lg:px-3"
                    >
                      <ChevronRight className="size-5 rotate-90 lg:rotate-0" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </AccentSurface>
      </Reveal>
    </Section>
  );
}
