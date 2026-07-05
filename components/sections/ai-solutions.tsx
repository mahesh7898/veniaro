import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { AI_SOLUTIONS, AI_SOLUTIONS_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/** AI Solutions — one tall feature card beside a compact stack. */
export function AiSolutions() {
  const [featured, ...rest] = AI_SOLUTIONS;

  return (
    <Section
      id="ai-solutions"
      eyebrow={AI_SOLUTIONS_SECTION.eyebrow}
      title={AI_SOLUTIONS_SECTION.title}
      lead={AI_SOLUTIONS_SECTION.body}
    >
      <Stagger className="grid gap-6 lg:grid-cols-2">
        <StaggerItem className="h-full">
          <Card variant="feature" interactive className="flex h-full flex-col">
            <Chip icon={resolveIcon(featured.icon)} />
            <span className="vn-eyebrow">{featured.tag}</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-heading">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-muted">
              {featured.body}
            </p>
            <div className="mt-auto pt-8">
              <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-violet-bright">
                <span className="size-1.5 rounded-full bg-violet-bright shadow-[0_0_8px_2px_rgba(167,139,250,0.6)]" />
                Production-ready
              </span>
            </div>
          </Card>
        </StaggerItem>

        <div className="flex flex-col gap-6">
          {rest.map((s) => (
            <StaggerItem key={s.title} className="h-full">
              <Card interactive className="flex items-start gap-5">
                <Chip icon={resolveIcon(s.icon)} className="mb-0 shrink-0" />
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-semibold text-heading">
                      {s.title}
                    </h3>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                      {s.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                    {s.body}
                  </p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </div>
      </Stagger>
    </Section>
  );
}
