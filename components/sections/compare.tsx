import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { COMPARE_SECTION, COMPARISONS } from "@/constants/content";
import { ACCENT_VAR } from "@/components/primitives/accent-surface";

/** "VS" comparison cards. */
export function Compare() {
  return (
    <Section
      id="compare"
      eyebrow={COMPARE_SECTION.eyebrow}
      title={COMPARE_SECTION.title}
      aside={
        <Button asChild variant="outline" arrow>
          <a href={COMPARE_SECTION.cta.href}>{COMPARE_SECTION.cta.label}</a>
        </Button>
      }
    >
      <Stagger className="grid gap-6 md:grid-cols-3">
        {COMPARISONS.map((c) => (
          <StaggerItem key={c.title} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <div className="mb-6 flex items-center gap-3">
                <span
                  className="rounded-md border px-3 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em]"
                  style={{
                    color: ACCENT_VAR[c.accent],
                    background: `color-mix(in srgb, ${ACCENT_VAR[c.accent]} 14%, transparent)`,
                    borderColor: `color-mix(in srgb, ${ACCENT_VAR[c.accent]} 40%, transparent)`,
                  }}
                >
                  {c.left}
                </span>
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted">
                  vs
                </span>
                <span className="rounded-md border border-border px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-foreground">
                  {c.right}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-heading">{c.title}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{c.body}</p>
              <Button asChild variant="ghost" arrow className="mt-auto self-start pt-6">
                <a href={c.href}>Read more</a>
              </Button>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
