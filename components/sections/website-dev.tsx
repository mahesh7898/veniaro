import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { WebsiteShowcase } from "@/components/sections/website-showcase";
import { WEBSITE_SECTION, WEBSITE_TYPES } from "@/constants/content";

/** 1 — Website Development. Animated browser mockup beside the type index. */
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
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={WEBSITE_SECTION.primaryCta.href}>
                  {WEBSITE_SECTION.primaryCta.label}
                </a>
              </Button>
            </Magnetic>
            <Button asChild variant="ghost" arrow>
              <a href={WEBSITE_SECTION.secondaryCta.href}>
                {WEBSITE_SECTION.secondaryCta.label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
