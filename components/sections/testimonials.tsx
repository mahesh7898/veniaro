import { Section } from "@/components/primitives/section";
import { Monogram } from "@/components/primitives/monogram";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "@/constants/content";
import { ACCENT_VAR } from "@/components/primitives/accent-surface";

/** Glass cards with a chat-bubble proof exchange — quiet, technical proof. */
export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow={TESTIMONIALS_SECTION.eyebrow}
      title={TESTIMONIALS_SECTION.title}
    >
      <Stagger className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <StaggerItem key={t.name}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-[var(--radius-card)] border border-border bg-surface p-8 shadow-[var(--vn-shadow-card)] md:p-9">
              <div className="flex flex-col gap-3">
                <p className="w-fit rounded-2xl rounded-tl-sm border border-border bg-surface-2 px-4 py-3 text-[0.94rem] leading-relaxed text-foreground">
                  {t.quote}
                </p>
                <p
                  className="ml-auto w-fit rounded-2xl rounded-tr-sm px-4 py-2.5 text-[0.85rem] font-medium text-white"
                  style={{
                    background: `color-mix(in srgb, ${ACCENT_VAR[t.accent]} 24%, var(--vn-surface-1))`,
                    borderColor: `color-mix(in srgb, ${ACCENT_VAR[t.accent]} 40%, transparent)`,
                    borderWidth: 1,
                  }}
                >
                  {t.reply}
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <Monogram
                  name={t.name}
                  accent={t.accent}
                  className="size-9 rounded-full text-sm"
                />
                <div>
                  <p className="text-sm font-medium text-heading">{t.name}</p>
                  <p className="text-[0.78rem] text-muted">{t.title}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
