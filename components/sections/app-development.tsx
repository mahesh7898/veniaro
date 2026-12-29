import { ServiceLink } from "@/components/forms/service-interest";
import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { APP_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";
import { BookingDemo } from "./booking-demo";

export function AppDevelopment() {
  return (
    <section id="apps" className="scroll-mt-16 border-y border-border bg-white/[0.012] py-[var(--vn-section-y)]">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow className="mb-5">{APP_SECTION.eyebrow}</Eyebrow>
          <h2 className="vn-h2">{APP_SECTION.title}</h2>
          <p className="vn-lead mt-5">{APP_SECTION.body}</p>
          <ul className="my-8 grid gap-6">
            {APP_SECTION.features.map(({ icon, title, body }) => {
              const Icon = resolveIcon(icon);
              return (
                <li key={title} className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet/25 bg-violet/10 text-violet-bright">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-medium tracking-tight">{title}</h3>
                    <p className="mt-1 text-[.93rem] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ServiceLink service="apps">{APP_SECTION.cta}</ServiceLink>
        </div>
        <BookingDemo />
      </Container>
    </section>
  );
}
