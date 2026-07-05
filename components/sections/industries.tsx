import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { INDUSTRIES, INDUSTRIES_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/**
 * Industries — an editorial index list. Hairline-separated rows with an
 * oversized index, a display title that fills with the brand gradient on
 * hover, and a growing accent rule. Reads like a magazine contents page.
 */
export function Industries() {
  return (
    <Section id="industries" eyebrow={INDUSTRIES_SECTION.eyebrow} title={INDUSTRIES_SECTION.title}>
      <Stagger className="border-t border-border">
        {INDUSTRIES.map((ind, i) => {
          const Icon = resolveIcon(ind.icon);
          return (
            <StaggerItem key={ind.title}>
              <a
                href="#contact"
                data-cursor="hover"
                className="group relative grid grid-cols-1 items-center gap-4 border-b border-border py-8 transition-colors duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/[0.015] md:grid-cols-12 md:gap-8 md:py-10"
              >
                {/* accent rail that grows on hover */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-[image:var(--vn-grad-brand)] transition-transform duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />

                <div className="flex items-center gap-5 md:col-span-6">
                  <span className="font-mono text-[0.72rem] tabular-nums text-faint transition-colors group-hover:text-violet-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright transition-colors group-hover:border-[color:var(--vn-border-strong)]"
                  >
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <h3 className="bg-[image:var(--vn-grad-text)] bg-clip-text font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-none tracking-[-0.02em] text-heading transition-colors duration-[var(--vn-dur-std)] group-hover:text-transparent">
                    {ind.title}
                  </h3>
                </div>

                <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted md:col-span-2">
                  {ind.tag}
                </p>

                <p className="text-[0.94rem] leading-relaxed text-muted md:col-span-3">
                  {ind.body}
                </p>

                <span aria-hidden className="flex md:col-span-1 md:justify-end">
                  <ArrowUpRight className="size-5 text-muted transition-all duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-heading" />
                </span>
              </a>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
