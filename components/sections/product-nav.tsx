import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { SERVICES } from "@/constants/services";
import { cssVars } from "@/lib/css";
import { resolveIcon } from "@/lib/icons";

export function ProductNav() {
  return (
    <section id="products" className="scroll-mt-16 border-y border-border bg-white/[0.012] py-10 md:py-14">
      <Container>
        <h2 className="vn-eyebrow mb-6 flex items-center gap-5 text-foreground">
          Our services <span aria-hidden className="h-px flex-1 bg-border" />
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ id, icon, name, summary, color }) => {
            const Icon = resolveIcon(icon);
            return (
              <a
                key={id}
                href={`#${id}`}
                style={cssVars({ "--tone": color })}
                className="group flex items-center gap-3 rounded-md border border-white/10 bg-surface px-4 py-5 transition-colors hover:border-(--tone) hover:bg-surface-2 xl:gap-4 xl:p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--tone)/10 text-(--tone)">
                  <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold tracking-tight text-heading lg:text-[.96rem] xl:text-[1.06rem]">{name}</span>
                  <span className="mt-0.5 block text-[.81rem] leading-snug text-muted">{summary}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-[18px] shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--tone)" />
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
