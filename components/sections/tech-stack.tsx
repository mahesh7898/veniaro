import { Section } from "@/components/primitives/section";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { TECH_GROUPS, TECH_SECTION } from "@/constants/content";
import { ACCENT_VAR } from "@/components/primitives/accent-surface";

/** Technology Stack — grouped pill clusters, one accent per category. */
export function TechStack() {
  return (
    <Section id="stack" eyebrow={TECH_SECTION.eyebrow} title={TECH_SECTION.title}>
      <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {TECH_GROUPS.map((group) => (
          <StaggerItem key={group.label} className="h-full">
            <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-6">
              <div className="mb-5 flex items-center gap-2.5">
                <span
                  className="size-2 rounded-full"
                  style={{ background: ACCENT_VAR[group.accent] }}
                />
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                  {group.label}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-[0.82rem] text-foreground transition-colors hover:border-[color:var(--vn-border-strong)] hover:text-heading"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
