import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { WHY_POINTS, WHY_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/** Why Veniaro — sticky headline beside a grid of differentiators. */
export function WhyVeniaro() {
  return (
    <section id="why" className="scroll-mt-28 py-[var(--vn-section-y)]">
      <Container>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: headline + CTA (slides in from the left) */}
          <Reveal variant="slide-right" className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow className="mb-5">{WHY_SECTION.eyebrow}</Eyebrow>
            <h2 className="vn-h2">{WHY_SECTION.title}</h2>
            <p className="vn-lead mt-6 max-w-md">{WHY_SECTION.body}</p>
            <Button asChild variant="primary" arrow size="lg" className="mt-9">
              <a href={WHY_SECTION.cta.href}>{WHY_SECTION.cta.label}</a>
            </Button>
          </Reveal>

          {/* Right: reasons grid */}
          <Stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {WHY_POINTS.map((p) => {
              const Icon = resolveIcon(p.icon);
              return (
                <StaggerItem key={p.title}>
                  <span
                    aria-hidden
                    className="grid size-10 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright"
                  >
                    <Icon className="size-[18px]" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-heading">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                    {p.body}
                  </p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
