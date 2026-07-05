import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { PROCESS_SECTION, PROCESS_STEPS } from "@/constants/content";

/** How We Work — a 4-step process, numbered with gradient indices. */
export function HowWeWork() {
  return (
    <Section id="process" eyebrow={PROCESS_SECTION.eyebrow} title={PROCESS_SECTION.title}>
      <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((s) => (
          <StaggerItem key={s.step} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[linear-gradient(90deg,var(--vn-border-strong),transparent)]" />
                <span className="size-1.5 rounded-full bg-violet-bright shadow-[0_0_8px_2px_rgba(167,139,250,0.5)]" />
              </div>
              <span className="vn-grad-text font-display text-[3.25rem] font-semibold leading-none">
                {s.step}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-heading">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{s.body}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
