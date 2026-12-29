import { Mail, MessageCircle } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { CONTACT_SECTION } from "@/constants/content";
import { SITE } from "@/constants/site";

type Detail = {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const DETAILS: Detail[] = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE.phone,
    href: SITE.whatsapp,
    external: true,
  },
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
];

export function Contact() {
  return (
    <Section id="contact" eyebrow={CONTACT_SECTION.eyebrow} title={CONTACT_SECTION.title}>
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal variant="slide-right" className="flex flex-col gap-8">
          <p className="max-w-md text-lg text-muted">
            Tell us what you want to build, who it’s for and when you’d like to launch.
            We’ll reply within one business day.
          </p>
          {DETAILS.map(({ icon: Icon, label, value, href, external }) => (
            <div key={label} className="flex items-start gap-4">
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-ink-600"
              >
                <Icon className="size-4 text-fog-100" />
              </span>
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    data-cursor="hover"
                    className="mt-1 inline-block text-fog-100 transition-colors hover:text-violet-bright"
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-fog-100">{value}</p>
                )}
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal variant="slide-left" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
