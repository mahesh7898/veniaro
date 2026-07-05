import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { CheckList } from "@/components/primitives/check-list";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { PRICING_CTA, PRICING_SECTION, PRICING_TIERS } from "@/constants/content";

/** Pricing CTA — three tiers, then a bold gradient call-to-action band. */
export function PricingCta() {
  return (
    <Section
      id="pricing"
      eyebrow={PRICING_SECTION.eyebrow}
      title={PRICING_SECTION.title}
      lead={PRICING_SECTION.body}
    >
      <Stagger className="grid gap-6 md:grid-cols-3">
        {PRICING_TIERS.map((tier) => (
          <StaggerItem key={tier.name} className="h-full">
            <Card
              variant={tier.featured ? "feature" : "default"}
              interactive
              className="flex h-full flex-col"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-heading">
                  {tier.name}
                </h3>
                {tier.featured && (
                  <span className="rounded-full bg-[image:var(--vn-grad-brand)] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold text-heading">
                  {tier.price}
                </span>
                {tier.cadence && (
                  <span className="text-[0.85rem] text-muted">{tier.cadence}</span>
                )}
              </div>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{tier.body}</p>

              <CheckList items={tier.features} className="mt-6" />

              <Button
                asChild
                variant={tier.featured ? "primary" : "outline"}
                arrow
                className="mt-8 w-full"
              >
                <a href={tier.cta.href}>{tier.cta.label}</a>
              </Button>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      {/* CTA band */}
      <div className="vn-gradient-ring relative mt-8 overflow-hidden rounded-2xl border border-border bg-surface p-10 text-center md:p-16">
        <div
          aria-hidden
          className="vn-glow absolute inset-x-0 -top-10 mx-auto size-80 opacity-70"
        />
        <div className="relative">
          <h3 className="mx-auto max-w-2xl text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-heading">
            {PRICING_CTA.title}
          </h3>
          <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">
            {PRICING_CTA.body}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={PRICING_CTA.primary.href}>{PRICING_CTA.primary.label}</a>
              </Button>
            </Magnetic>
            <Button asChild variant="ghost" arrow>
              <a href={PRICING_CTA.secondary.href}>{PRICING_CTA.secondary.label}</a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
