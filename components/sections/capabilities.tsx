import { Check } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { CAPABILITIES, CAPABILITIES_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      eyebrow={CAPABILITIES_SECTION.eyebrow}
      title={CAPABILITIES_SECTION.title}
      aside={
        <Button asChild variant="outline" arrow>
          <a href={CAPABILITIES_SECTION.cta.href}>{CAPABILITIES_SECTION.cta.label}</a>
        </Button>
      }
    >
      <Stagger className="grid gap-6 md:grid-cols-3">
        {CAPABILITIES.map((cap) => (
          <StaggerItem key={cap.title} className="h-full">
            <Card interactive className="h-full">
              <Chip icon={resolveIcon(cap.icon)} />
              <h3 className="font-display text-lg font-semibold text-heading">{cap.title}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{cap.body}</p>
              <ul className="mt-5 flex flex-col gap-2">
                {cap.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[0.85rem] text-foreground">
                    <Check className="size-3.5 shrink-0 text-violet-bright" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
