import { Section } from "@/components/primitives/section";
import { MediaFrame } from "@/components/primitives/media-frame";
import { Reveal } from "@/components/motion/reveal";
import { ImageZoom } from "@/components/motion/image-zoom";
import { Button } from "@/components/ui/button";
import { CASE_STUDIES, WORK_SECTION } from "@/constants/content";

/** Case studies: accent-framed mockup + spec list (Stack / Client / Role). */
export function Work() {
  return (
    <Section id="work" eyebrow={WORK_SECTION.eyebrow} title={WORK_SECTION.title}>
      <div className="flex flex-col gap-8">
        {CASE_STUDIES.map((study, i) => (
          <Reveal key={study.name} delay={i * 0.05}>
            <article className="grid gap-8 rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-[var(--vn-shadow-card)] transition-colors duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[color:var(--vn-border-strong)] md:grid-cols-2 md:p-8">
              <ImageZoom className="min-h-64 rounded-xl">
                <MediaFrame accent={study.accent} className="size-full min-h-64">
                  <span className="vn-grad-text font-display text-4xl font-semibold">
                    {study.name}
                  </span>
                </MediaFrame>
              </ImageZoom>

              <div className="flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-heading">{study.name}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
                    {study.summary}
                  </p>
                </div>

                <dl className="flex flex-col gap-0 text-[0.85rem]">
                  <div className="flex justify-between gap-4 border-t border-border py-3">
                    <dt className="font-mono uppercase tracking-[0.08em] text-muted">Stack</dt>
                    <dd className="text-right text-fog-100">{study.stack.join(", ")}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-border py-3">
                    <dt className="font-mono uppercase tracking-[0.08em] text-muted">Client</dt>
                    <dd className="text-fog-100">{study.client}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-y border-border py-3">
                    <dt className="font-mono uppercase tracking-[0.08em] text-muted">Role</dt>
                    <dd className="text-fog-100">{study.role}</dd>
                  </div>
                </dl>

                <Button asChild variant="ghost" arrow className="self-start">
                  <a href={study.href}>Preview {study.name}</a>
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
