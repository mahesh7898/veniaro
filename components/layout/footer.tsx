import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { FooterWordmark } from "@/components/layout/footer-wordmark";
import { FOOTER_NAV } from "@/constants/nav";
import { SITE } from "@/constants/site";

const SOCIALS = [
  { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
  { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface pt-[var(--vn-section-y)]">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="vn-eyebrow mb-3">Ready to start?</p>
            <a
              href="#contact"
              className="font-display text-3xl font-semibold text-heading transition-colors hover:text-violet-bright"
              data-cursor="hover"
            >
              {SITE.email}
            </a>
          </div>
          <div className="flex items-start gap-4">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-md border border-border text-fog-100 transition-colors hover:text-paper"
                data-cursor="hover"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <nav className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4" aria-label="Footer">
          {FOOTER_NAV.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-paper">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[0.9rem] text-muted transition-colors hover:text-fog-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-16 flex flex-col-reverse gap-2 border-t border-border pt-6 text-[0.8rem] text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.address.full}</p>
        </div>
      </Container>

      <FooterWordmark />
    </footer>
  );
}
