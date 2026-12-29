import { Container } from "@/components/primitives/container";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { CONSULTATION_CTA } from "@/constants/content";

/** Closing conversion band — the gradient CTA panel from the pricing section. */
export function ConsultationCta() {
  return (
    <section className="py-[var(--vn-section-y)]">
      <Container>
        <Reveal variant="blur">
          <div className="vn-gradient-ring relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-10 text-center md:p-16">
            <div
              aria-hidden
              className="vn-glow absolute inset-x-0 -top-10 mx-auto size-80 opacity-70"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-heading">
                {CONSULTATION_CTA.title}
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">
                {CONSULTATION_CTA.body}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
                <Magnetic>
                  <Button asChild variant="primary" arrow size="lg">
                    <a href={CONSULTATION_CTA.primary.href}>
                      {CONSULTATION_CTA.primary.label}
                    </a>
                  </Button>
                </Magnetic>
                <Button asChild variant="ghost" arrow>
                  <a href={CONSULTATION_CTA.secondary.href}>
                    {CONSULTATION_CTA.secondary.label}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
