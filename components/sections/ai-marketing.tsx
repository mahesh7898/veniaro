import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CheckList } from "@/components/primitives/check-list";
import { ServiceLink } from "@/components/forms/service-interest";
import { MarketingShowcase } from "@/components/sections/marketing-showcase";
import { MARKETING_SECTION, MARKETING_SERVICES } from "@/constants/content";

export function AiMarketing() {
  const half = Math.ceil(MARKETING_SERVICES.length / 2);

  return (
    <Section
      id="marketing"
      eyebrow={MARKETING_SECTION.eyebrow}
      title={MARKETING_SECTION.title}
      lead={MARKETING_SECTION.body}
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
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
            <ServiceLink service="marketing">{MARKETING_SECTION.cta}</ServiceLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
