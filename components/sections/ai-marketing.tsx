import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CheckList } from "@/components/primitives/check-list";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { MarketingShowcase } from "@/components/sections/marketing-showcase";
import { MARKETING_SECTION, MARKETING_SERVICES } from "@/constants/content";

/**
 * 5 — AI Marketing. Two-column layout. Left = the vertical
 * "AI Marketing Platform" hierarchy (featured UGC → 2 supporting
 * videos → performance dashboard). Right = editorial copy, capability
 * list, CTA. No duplicate metrics; the dashboard already carries the
 * numbers.
 */
export function AiMarketing() {
  const half = Math.ceil(MARKETING_SERVICES.length / 2);

  return (
    <Section
      id="marketing"
      eyebrow={MARKETING_SECTION.eyebrow}
      title={MARKETING_SECTION.title}
      lead={MARKETING_SECTION.body}
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <Reveal variant="slide-right">
          <MarketingShowcase />
        </Reveal>

        <div className="flex flex-col gap-7">
          <div>
            <p className="vn-eyebrow mb-5">What Veniaro runs for you</p>
            <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              <CheckList items={MARKETING_SERVICES.slice(0, half)} />
              <CheckList items={MARKETING_SERVICES.slice(half)} />
            </div>
          </div>

          <div>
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
