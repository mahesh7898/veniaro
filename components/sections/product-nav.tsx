import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { PRODUCT_NAV, PRODUCT_NAV_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/**
 * Product index — replaces the old logo proof strip. A compact, hairline
 * grid of the six flagship products, each an anchor to its section with the
 * signature gradient hover-rail (mirrors the industries interaction).
 */
export function ProductNav() {
  return (
    <section
      id="products"
      className="scroll-mt-28 border-y border-border py-16 md:py-20"
    >
      <Container>
        <p className="vn-eyebrow mb-8 text-center">
          {PRODUCT_NAV_SECTION.eyebrow}
        </p>
        <Stagger className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_NAV.map((p) => {
            const Icon = resolveIcon(p.icon);
            return (
              <StaggerItem key={p.name}>
                <a
                  href={p.href}
                  data-cursor="hover"
                  className="vn-border-beam group relative flex h-full items-center gap-4 bg-background p-6 transition-colors duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/[0.015]"
                >
                  {/* accent rail that grows on hover */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-[image:var(--vn-grad-brand)] transition-transform duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />
                  <span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright transition-colors group-hover:border-[color:var(--vn-border-strong)]"
                  >
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[0.98rem] font-semibold text-heading">
                      {p.name}
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                      {p.tag}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-muted transition-all duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-heading"
                  />
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
