import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { AutomationFlow } from "@/components/sections/automation-flow";
import { BIZ_SECTION, BIZ_SOLUTIONS } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/** 4 — AI Business Automation. Flow diagram over a grid of 15 solutions. */
export function BusinessAutomation() {
  return (
    <Section
      id="automation"
      eyebrow={BIZ_SECTION.eyebrow}
      title={BIZ_SECTION.title}
      lead={BIZ_SECTION.body}
      cta={{ label: "Book a consultation", href: "#contact" }}
    >
      <Reveal variant="blur">
        <AutomationFlow />
      </Reveal>

      <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BIZ_SOLUTIONS.map((s) => (
          <StaggerItem key={s.title} className="h-full">
            <Card interactive className="flex h-full items-center gap-4 !p-5">
              <Chip
                icon={resolveIcon(s.icon)}
                className="mb-0 size-10 shrink-0"
              />
              <h3 className="font-display text-[0.98rem] font-semibold leading-tight text-heading">
                {s.title}
              </h3>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
