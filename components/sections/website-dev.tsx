import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { WebsiteShowcase } from "@/components/sections/website-showcase";
import {
  WEBSITE_GROWTH_PILLARS,
  WEBSITE_GROWTH_SECTION,
  WEBSITE_GROWTH_SERVICES,
  WEBSITE_SECTION,
  WEBSITE_TYPES,
} from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/**
 * 1 — Website Development. Animated browser mockup beside the type index,
 * then a "Growth & Visibility" subsection (SEO / AEO / GEO) and a
 * "Website Growth Services" grid of premium service cards.
 */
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

      {/* Growth & Visibility — SEO / AEO / GEO pillars */}
      <div className="mt-20 border-t border-border pt-14">
        <Reveal className="mb-10 max-w-2xl">
          <p className="vn-eyebrow mb-4">
            {WEBSITE_GROWTH_SECTION.eyebrow}
          </p>
          <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-heading text-wrap-balance">
            {WEBSITE_GROWTH_SECTION.title}
          </h3>
          <p className="vn-lead mt-5">{WEBSITE_GROWTH_SECTION.body}</p>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WEBSITE_GROWTH_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.title} className="h-full">
              <Card
                variant="feature"
                interactive
                className="flex h-full flex-col"
              >
                <Chip icon={resolveIcon(pillar.icon)} />
                <h4 className="font-display text-[1.2rem] font-semibold leading-tight text-heading">
                  {pillar.title}
                </h4>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-foreground">
                  {pillar.body}
                </p>
                <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
                  {pillar.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2.5 text-[0.84rem] text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet-bright"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Website Growth Services — 12 service cards */}
      <div className="mt-20 border-t border-border pt-14">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="vn-eyebrow mb-4">Website Growth Services</p>
            <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-heading text-wrap-balance">
              The full-stack services that get you found, cited, and converted.
            </h3>
          </div>
          <p className="max-w-md text-[0.92rem] text-muted">
            Every growth service is delivered by the team that built the
            site, so strategy, code, and content move together.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {WEBSITE_GROWTH_SERVICES.map((service) => (
            <StaggerItem key={service} className="h-full">
              <Card
                interactive
                className="flex h-full items-center gap-3.5 !p-5"
              >
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright"
                >
                  <span className="block size-1.5 rounded-full bg-[image:var(--vn-grad-brand)] shadow-[0_0_12px_rgba(139,92,246,0.5)]" />
                </span>
                <p className="font-display text-[0.96rem] font-medium leading-tight text-heading">
                  {service}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
