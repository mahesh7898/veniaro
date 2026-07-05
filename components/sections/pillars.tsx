import { Section } from "@/components/primitives/section";
import { Slab } from "@/components/primitives/slab";
import { Reveal } from "@/components/motion/reveal";
import { PILLARS, PILLARS_SECTION } from "@/constants/content";

export function Pillars() {
  return (
    <Section
      id="pillars"
      eyebrow={PILLARS_SECTION.eyebrow}
      title={PILLARS_SECTION.title}
      cta={PILLARS_SECTION.cta}
    >
      <div className="flex flex-col gap-6 md:gap-8">
        {PILLARS.map((pillar, i) => (
          <Reveal key={pillar.index} delay={i * 0.06}>
            <Slab pillar={pillar} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
