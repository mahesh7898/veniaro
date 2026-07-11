import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Magnetic } from "@/components/motion/magnetic";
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
      aside={
        <Magnetic>
          <a
            href="#contact"
            data-cursor="hover"
            className="relative vn-border-beam group inline-flex items-center gap-2 overflow-hidden rounded-full bg-[image:var(--vn-grad-brand)] px-7 py-4 text-[0.98rem] font-medium text-white shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)] transition-[box-shadow,transform,filter] duration-[var(--vn-dur-std)] ease-vn hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(139,92,246,0.85)] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-bright/70"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%)] transition-transform duration-700 ease-vn group-hover:translate-x-full"
            />
            <span className="relative">Book a consultation</span>
            <ArrowUpRight
              aria-hidden
              className="relative size-4 transition-transform duration-[var(--vn-dur-micro)] ease-vn group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Magnetic>
      }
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
