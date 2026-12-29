import { Section } from "@/components/primitives/section";
import { ServiceDetails } from "@/components/primitives/service-details";
import { CheckList } from "@/components/primitives/check-list";
import { Chip } from "@/components/primitives/chip";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { ServiceLink } from "@/components/forms/service-interest";
import { WebsiteShowcase } from "@/components/sections/website-showcase";
import {
  WEBSITE_GROWTH_PILLARS,
  WEBSITE_GROWTH_SECTION,
  WEBSITE_GROWTH_SERVICES,
  WEBSITE_SECTION,
  WEBSITE_TYPES,
} from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

export function WebsiteDev() {
  return (
    <Section
      id="websites"
      eyebrow={WEBSITE_SECTION.eyebrow}
      title={WEBSITE_SECTION.title}
      lead={WEBSITE_SECTION.body}
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="slide-right">
          <WebsiteShowcase />
        </Reveal>

        <div>
          <Stagger className="flex flex-wrap gap-2.5">
            {WEBSITE_TYPES.map((type) => (
              <StaggerItem key={type}>
                <span className="inline-flex rounded-full border border-border bg-white/[0.02] px-3.5 py-2 text-[0.84rem] text-foreground transition-colors hover:border-[color:var(--vn-border-strong)] hover:text-heading">
                  {type}
                </span>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <ServiceLink service="websites">{WEBSITE_SECTION.primaryCta}</ServiceLink>
            <Button asChild variant="ghost" arrow>
              <a href={WEBSITE_SECTION.secondaryCta.href}>
                {WEBSITE_SECTION.secondaryCta.label}
              </a>
            </Button>
          </div>
        </div>
      </div>

      <ServiceDetails title={WEBSITE_GROWTH_SECTION.title}>
        <p className="mb-6 max-w-3xl text-muted">{WEBSITE_GROWTH_SECTION.body}</p>
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          {WEBSITE_GROWTH_PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <Chip className="mb-3" icon={resolveIcon(pillar.icon)} />
              <h3>{pillar.title}</h3>
              <p className="my-3 text-sm leading-relaxed text-muted">{pillar.body}</p>
              <CheckList items={pillar.points} />
            </div>
          ))}
        </div>
        <h3 className="vn-eyebrow mb-4 border-t border-border pt-6">Website growth services</h3>
        <CheckList items={WEBSITE_GROWTH_SERVICES} className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3" />
      </ServiceDetails>
    </Section>
  );
}
