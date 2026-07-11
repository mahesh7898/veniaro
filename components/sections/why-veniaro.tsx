import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Magnetic } from "@/components/motion/magnetic";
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
            <Magnetic>
              <a
                href={WHY_SECTION.cta.href}
                data-cursor="hover"
                className="relative vn-border-beam group mt-9 inline-flex items-center gap-2 overflow-hidden rounded-full bg-[image:var(--vn-grad-brand)] px-7 py-4 text-[0.98rem] font-medium text-white shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)] transition-[box-shadow,transform,filter] duration-[var(--vn-dur-std)] ease-vn hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(139,92,246,0.85)] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-bright/70"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%)] transition-transform duration-700 ease-vn group-hover:translate-x-full"
                />
                <span className="relative">{WHY_SECTION.cta.label}</span>
                <ArrowUpRight
                  aria-hidden
                  className="relative size-4 transition-transform duration-[var(--vn-dur-micro)] ease-vn group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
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
