import type { Metadata } from "next";
import { Container, Section } from "@/components/v2/layout-primitives";
import { ProjectForm } from "@/components/v2/project-form";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import {
  CONTACT,
  CONTACT_DESCRIPTION,
  CONTACT_HERO,
  CONTACT_NEXT_STEPS,
} from "@/constants/contact";
import { SITE } from "@/constants/site";
import { breadcrumbJsonLd, buildMetadata, contactPageJsonLd } from "@/lib/seo";

const { path: PATH, title: TITLE } = CONTACT;

export const metadata: Metadata = buildMetadata({
  // buildMetadata appends " | Veniaro" — don't repeat it here.
  title: TITLE,
  description: CONTACT_DESCRIPTION,
  path: PATH,
});

/**
 * Route-level structured data.
 *
 * `ContactPage` rather than plain `WebPage` — this is the one route where the
 * page type itself is the useful signal, since it tells a crawler (and an
 * answer engine asked "how do I contact Veniaro") that the contact details on
 * it are the real ones. It carries no `about` topics: the page is a form, not
 * an answer to a subject query. Organization/LocalBusiness already carry the
 * email, phone and address globally from `app/layout.tsx`, so nothing here
 * repeats them.
 */
function PageSchema() {
  const graph: { id: string; node: object }[] = [
    {
      id: "contactpage",
      node: contactPageJsonLd({
        path: PATH,
        title: `${TITLE} | Veniaro`,
        description: CONTACT_DESCRIPTION,
      }),
    },
    {
      id: "breadcrumb",
      node: breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: TITLE, href: PATH },
      ]),
    },
  ];

  return (
    <>
      {graph.map((entry) => (
        <script
          key={entry.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry.node) }}
        />
      ))}
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageSchema />

      <Section className="pb-[var(--vb-block)]">
        <Container>
          <SectionLabel index={CONTACT_HERO.index}>
            {CONTACT_HERO.label}
          </SectionLabel>
          <Heading level="h1" className="mt-6 max-w-[22ch]">
            {CONTACT_HERO.heading}
          </Heading>
          <Lead className="mt-6 max-w-[58ch]">{CONTACT_HERO.lead}</Lead>
        </Container>
      </Section>

      <Section tone="recessed" divided className="pt-[var(--vb-block)]">
        <Container>
          <div className="grid gap-[var(--vb-block)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
            {/* The form is the page's main content but carries no visible
                title — the h1 above already names the task. An sr-only heading
                gives it a place in the outline so it can be reached by heading
                navigation, without adding a label the design does not need. */}
            <div>
              <h2 className="sr-only">Project brief</h2>
              <ProjectForm />
            </div>

            <div className="flex flex-col gap-[var(--vb-block)]">
              <div>
                <SectionLabel as="h2">Direct</SectionLabel>
                <ul className="mt-5 grid gap-4">
                  <li className="flex flex-wrap items-baseline gap-x-3">
                    <span className="vb-label">Email</span>
                    <a className="vb-link text-vb-body" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex flex-wrap items-baseline gap-x-3">
                    <span className="vb-label">WhatsApp</span>
                    <a
                      className="vb-link text-vb-body"
                      href={SITE.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {SITE.phone}
                    </a>
                  </li>
                  <li className="flex flex-wrap items-baseline gap-x-3">
                    <span className="vb-label">Based in</span>
                    <span className="text-vb-body">
                      {SITE.address.locality}, {SITE.address.region}
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <SectionLabel as="h2">What happens next</SectionLabel>
                <ol className="mt-5 grid gap-0">
                  {CONTACT_NEXT_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="grid grid-cols-[auto_1fr] gap-x-4 border-t-2 border-vb-ink py-5 last:border-b-2"
                    >
                      <span className="vb-label pt-1">{item.step}</span>
                      <div>
                        <h3 className="vb-h3">{item.title}</h3>
                        <p className="mt-2 text-vb-small text-vb-body">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
