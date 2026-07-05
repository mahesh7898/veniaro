import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Monogram } from "@/components/primitives/monogram";
import { Pill } from "@/components/primitives/pill";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Tilt } from "@/components/motion/tilt";
import { PRODUCTS, PRODUCTS_SECTION } from "@/constants/content";
import { ACCENT_VAR } from "@/components/primitives/accent-surface";

/** Products — 3-up cards for the studio's own tools. */
export function Products() {
  return (
    <Section
      id="products"
      eyebrow={PRODUCTS_SECTION.eyebrow}
      title={PRODUCTS_SECTION.title}
      cta={PRODUCTS_SECTION.cta}
    >
      <Stagger className="grid gap-6 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <StaggerItem key={p.name} className="h-full">
            <Tilt glare className="h-full">
            <Card interactive className="flex h-full flex-col [transform:translateZ(0)]">
              <div className="flex items-center justify-between">
                <Monogram name={p.name} accent={p.accent} />
                <Pill dot dotColor={ACCENT_VAR[p.accent]}>
                  {p.status}
                </Pill>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <h3 className="font-display text-xl font-semibold text-heading">
                  {p.name}
                </h3>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  {p.tag}
                </span>
              </div>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{p.body}</p>

              <a
                href={p.href}
                data-cursor="hover"
                className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.85rem] font-medium text-foreground transition-colors hover:text-heading"
              >
                Explore {p.name}
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-[var(--vn-dur-micro)] ease-vn group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Card>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
