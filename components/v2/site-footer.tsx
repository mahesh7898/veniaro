import Link from "next/link";
import { Wordmark } from "@/components/v2/wordmark";
import { SITE_CTA, SITE_FOOTER_NAV } from "@/constants/nav";
import { SITE } from "@/constants/site";
import { Button } from "@/components/v2/button";

/**
 * V2 footer — "Paper & Press".
 *
 * A full-bleed ink panel closing the page. It carries `.vb-inverse`, which
 * re-points the token set rather than restyling components, so the borders,
 * hard shadows and buttons inside it flip to their light-on-dark forms without
 * a single override. The oversized wordmark at the bottom is the one piece of
 * pure typographic decoration in the system.
 */

const SOCIAL: { label: string; href: string }[] = [
  { label: "LinkedIn", href: SITE.social.linkedin },
  { label: "Instagram", href: SITE.social.instagram },
  { label: "X", href: SITE.social.x },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="vb-inverse border-t-2 border-vb-ink">
      <div className="mx-auto max-w-[var(--vb-container)] px-[var(--vb-gutter)]">
        {/* Top row: positioning statement + primary CTA. */}
        <div className="grid gap-10 py-[var(--vb-block-lg)] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Wordmark className="text-[1.15rem]" />
            <p className="vb-lead mt-6 max-w-[46ch]">
              Veniaro builds websites, applications and AI systems for modern
              businesses. Strategy, design, engineering and automation — under
              one roof.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <Button asChild variant="secondary" size="lg" arrow>
              <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
            </Button>
            <dl className="grid gap-3 text-vb-small lg:text-right">
              <div className="flex flex-wrap items-baseline gap-x-3 lg:justify-end">
                <dt className="vb-label">Email</dt>
                <dd>
                  <a className="vb-link" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 lg:justify-end">
                <dt className="vb-label">WhatsApp</dt>
                <dd>
                  <a
                    className="vb-link"
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE.phone}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 lg:justify-end">
                <dt className="vb-label">Based in</dt>
                <dd className="text-vb-body">
                  {SITE.address.locality}, {SITE.address.region}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Link columns. */}
        <nav
          aria-label="Footer"
          className="grid gap-10 border-t-2 border-vb-ink py-[var(--vb-block)] sm:grid-cols-2 lg:grid-cols-3"
        >
          {SITE_FOOTER_NAV.map((group) => (
            <div key={group.title}>
              <h2 className="vb-label text-vb-ink">{group.title}</h2>
              {/* `gap-1` plus `py-2` on the link rather than `gap-3` on the
                  list: the padding is part of the tap target, the gap is not,
                  and these rows were ~23px tall on a phone. */}
              <ul className="mt-4 grid gap-1">
                {group.items.map((item) => (
                  <li key={`${group.title}-${item.href}`}>
                    <Link
                      href={item.href}
                      className="inline-block py-2 text-vb-small text-vb-body transition-colors duration-[var(--vb-dur-fast)] hover:text-vb-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Legal row. */}
        <div className="flex flex-col gap-4 border-t-2 border-vb-ink py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="vb-label">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  // `vb-label` sets `line-height: 1` at 0.7rem, so without
                  // padding these were ~11px tall — the smallest tap targets
                  // on the site.
                  className="vb-label inline-block py-2.5 transition-colors duration-[var(--vb-dur-fast)] hover:text-vb-ink"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, clipped by the viewport edge. Decoration only. */}
      <div aria-hidden className="overflow-hidden border-t-2 border-vb-ink">
        <p className="vb-display -mb-[0.14em] px-[var(--vb-gutter)] pt-6 text-[clamp(4rem,17vw,15rem)] leading-[0.78] text-transparent [-webkit-text-stroke:2px_var(--vb-ink)]">
          Veniaro
        </p>
      </div>
    </footer>
  );
}
