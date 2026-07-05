import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CheckList } from "@/components/primitives/check-list";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { MarketingShowcase } from "@/components/sections/marketing-showcase";
import { MARKETING_OFFERINGS, MARKETING_SECTION } from "@/constants/content";

/** 5 — AI Lead Generation. Preview bento beside the full offering set. */
export function AiMarketing() {
  const half = Math.ceil(MARKETING_OFFERINGS.length / 2);

  return (
    <Section
      id="leads"
      eyebrow={MARKETING_SECTION.eyebrow}
      title={MARKETING_SECTION.title}
      lead={MARKETING_SECTION.body}
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal variant="slide-right">
          <MarketingShowcase />
        </Reveal>

        <div>
          <p className="vn-eyebrow mb-6">What Veniaro collects for you</p>
          <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            <CheckList items={MARKETING_OFFERINGS.slice(0, half)} />
            <CheckList items={MARKETING_OFFERINGS.slice(half)} />
          </div>

          <div className="mt-9">
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={MARKETING_SECTION.cta.href}>
                  {MARKETING_SECTION.cta.label}
                </a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </Section>
  );
}
