import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/v2/button";
import { Card, ProcessStep, ValueCard } from "@/components/v2/cards";
import { CtaBand } from "@/components/v2/cta-band";
import { Faq } from "@/components/v2/faq";
import { Container, Section } from "@/components/v2/layout-primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/v2/reveal";
import { SectionHeader } from "@/components/v2/section-header";
import { Heading, Lead, SectionLabel, TagList } from "@/components/v2/type";
import { SITE_CTA } from "@/constants/nav";
import {
  WEBSITE_BUILD_TYPES,
  WEBSITES_FAQ,
  WEBSITES_GROWTH_PILLARS,
  WEBSITES_GROWTH_SERVICES,
  WEBSITES_HERO,
  WEBSITES_INCLUDED,
  WEBSITES_PRINCIPLES,
  WEBSITES_PROCESS,
  WEBSITES_SPEC,
} from "@/constants/websites";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqPageJsonLd,
  servicePageJsonLd,
  webpageJsonLd,
} from "@/lib/seo";

const PATH = "/websites";
const TITLE = "Website development";
// Kept under ~155 characters: this string is the SERP snippet, the OG/Twitter
// description and the `Service.description` in schema, and Google truncates
// around 155 — the previous 164-character version was cut mid-clause.
const DESCRIPTION =
  "Veniaro designs and builds fast, accessible websites in Next.js — business sites, ecommerce, landing pages, web apps — with SEO, AEO and GEO built in.";
/** What this page is about, for `WebPage.about`. Only topics it truly answers. */
const TOPICS = [
  "Website Development",
  "Ecommerce Website Development",
  "Landing Page Design",
  "Next.js Development",
  "SEO Services",
  "AEO Services",
  "GEO Services",
  "Core Web Vitals",
  "Web Accessibility",
] as const;

export const metadata: Metadata = buildMetadata({
  // buildMetadata appends " | Veniaro" — don't repeat it here.
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function WebsitesPage() {
  return (
    <>
      <PageSchema />
      <Hero />
      <Principles />
      <WhatWeBuild />
      <Included />
      <Growth />
      <Process />
      <Questions />
      <CtaBand
        // No `heading` — "What should we build?" is CtaBand's default. Restating
        // it here made three routes look like they had chosen it independently.
        body="Tell us what the site has to do. We will tell you what it takes, what it costs, and how long it needs."
        secondary={{ label: "See AI automation", href: "/ai-automation" }}
      />
    </>
  );
}

/**
 * Route-level structured data. Plain script tags rather than next/script so the
 * graph is present in the first server-rendered HTML, which is what crawlers
 * and answer engines read.
 */
function PageSchema() {
  const graph: { id: string; node: object }[] = [
    {
      id: "webpage",
      node: webpageJsonLd({
        path: PATH,
        title: `${TITLE} | Veniaro`,
        description: DESCRIPTION,
        topics: TOPICS,
      }),
    },
    {
      id: "breadcrumb",
      node: breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: "Websites", href: PATH },
      ]),
    },
    {
      id: "service",
      node: servicePageJsonLd({
        name: "Website Development",
        serviceType: "Website design and development",
        description: DESCRIPTION,
        path: PATH,
        offerings: WEBSITE_BUILD_TYPES,
      }),
    },
    { id: "faq", node: faqPageJsonLd(WEBSITES_FAQ, PATH) },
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

/**
 * Hero. Copy on the left, a build spec on the right.
 *
 * The spec panel is real information — the stack we use, the budgets we hold
 * ourselves to, what you own afterwards — rather than a mocked-up browser
 * window. It gives the hero a second column without pretending to show work.
 */
function Hero() {
  return (
    <Section className="pb-[var(--vb-block)]">
      <Container>
        <div className="grid gap-[var(--vb-block)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index={WEBSITES_HERO.index}>
              {WEBSITES_HERO.label}
            </SectionLabel>
            <Heading level="h1" as="h1" className="mt-6 max-w-[20ch]">
              {WEBSITES_HERO.heading}
            </Heading>
            <Lead className="mt-6 max-w-[58ch]">{WEBSITES_HERO.lead}</Lead>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" arrow>
                <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
              </Button>
              <Button asChild variant="quiet" size="lg">
                <Link href={WEBSITES_HERO.secondary.href}>
                  {WEBSITES_HERO.secondary.label}
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="p-6 md:p-7">
              <p className="vb-label text-vb-ink">Build spec</p>
              <dl className="mt-5 border-t-2 border-vb-ink">
                {WEBSITES_SPEC.map((row) => (
                  <div
                    key={row.term}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-vb-ink py-3.5"
                  >
                    <dt className="vb-label">{row.term}</dt>
                    <dd className="font-mono text-[0.8rem] text-vb-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/**
 * What "works" actually means. Four commitments about how the thing is built —
 * ValueCard has no metric slot, so this section cannot drift into invented
 * statistics later.
 */
function Principles() {
  return (
    <Section tone="recessed" divided className="pt-[var(--vb-block)]">
      <Container>
        <SectionHeader
          label="The standard"
          index="02"
          heading="A website that works is fast, clear, findable and yours."
          lead="Four things we hold every build to. None of them are optional extras."
        />
        <RevealGroup
          as="ul"
          className="mt-[var(--vb-block)] grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WEBSITES_PRINCIPLES.map((item) => (
            <RevealItem key={item.title} as="li" className="flex">
              <ValueCard
                as="div"
                className="size-full"
                label={item.label}
                title={item.title}
                body={item.body}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/**
 * The twelve site types, drawn as a closed grid rather than twelve cards.
 *
 * Borders are painted on the top/left of the wrapper and the bottom/right of
 * each cell, so the rules never double up and the grid stays sealed at every
 * column count.
 */
function WhatWeBuild() {
  return (
    <Section id="what-we-build" divided>
      <Container>
        <SectionHeader
          label="What we build"
          index="03"
          heading="Twelve kinds of website, one way of building them."
          lead="The type changes what the site has to do. It does not change the engineering standard behind it."
        />

        <Reveal>
          <ul className="mt-[var(--vb-block)] grid border-l-2 border-t-2 border-vb-ink sm:grid-cols-2 lg:grid-cols-3">
            {WEBSITE_BUILD_TYPES.map((type, i) => (
              <li
                key={type}
                className="flex items-baseline gap-4 border-b-2 border-r-2 border-vb-ink bg-vb-paper px-5 py-5"
              >
                <span className="vb-label shrink-0 pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-vb-display text-[1.05rem] font-semibold text-vb-ink">
                  {type}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Both sibling capabilities, named in prose. The other two service
            pages each point at the other two from their own middle; this page
            only pointed at /applications, which left the automation route
            reachable from here by nav and hero button but never by a sentence
            that says what it is for. */}
        <p className="mt-8 max-w-[68ch] text-vb-small text-vb-body">
          If what you need is closer to software than to a website — dashboards,
          logins, records, internal tools — that is{" "}
          <Link className="vb-link" href="/applications">
            application development
          </Link>
          . If the site is only the front door and the work behind it should
          happen on its own, that is{" "}
          <Link className="vb-link" href="/ai-automation">
            AI automation
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}

/** Scope of a standard build, in three columns: design, build, launch. */
function Included() {
  return (
    <Section tone="recessed" divided>
      <Container>
        <SectionHeader
          label="Scope"
          index="04"
          heading="What is in the box."
          lead="Every project covers all three. Nothing on this list is quoted as an add-on later."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] grid gap-5 md:grid-cols-3">
          {WEBSITES_INCLUDED.map((group, i) => (
            <RevealItem key={group.title} as="li" className="flex">
              <Card className="size-full p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="vb-h3">{group.title}</h3>
                  <span className="vb-label">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="mt-5 border-t-2 border-vb-ink">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b-2 border-vb-ink py-3 text-vb-small text-vb-body last:border-b-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/**
 * Growth and visibility — SEO, AEO, GEO.
 *
 * Rendered on ink because it is the pivot of the page: the argument that a
 * website is only useful if it can be found. Tokens flip inside `.vb-inverse`,
 * so nothing here needs a dark-mode variant of its own.
 */
function Growth() {
  return (
    <Section id="growth" tone="ink" divided>
      <Container>
        <SectionHeader
          label="Growth and visibility"
          index="05"
          heading="Built to rank in search, in answers, and in AI results."
          lead="Visibility is no longer one channel. We pair classic SEO with Answer Engine and Generative Engine Optimization, so the site is structured for search engines to rank, for assistants to quote, and for a generative engine to cite when it composes an answer."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] grid gap-5 md:grid-cols-3">
          {WEBSITES_GROWTH_PILLARS.map((pillar) => (
            <RevealItem key={pillar.title} as="li" className="flex">
              <Card flat className="size-full p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="vb-h2-card">{pillar.title}</h3>
                  <span className="vb-label">{pillar.index}</span>
                </div>
                <p className="vb-meta mt-3 tracking-[0.06em] text-vb-muted">
                  {pillar.expansion}
                </p>
                <p className="mt-5 text-vb-small text-vb-body">{pillar.body}</p>

                <ul className="mt-6 border-t-2 border-vb-ink">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="vb-meta border-b-2 border-vb-ink py-3 uppercase leading-relaxed tracking-[0.09em] text-vb-muted last:border-b-0"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-[var(--vb-block)]">
          <p className="vb-label">Included in growth work</p>
          <TagList items={WEBSITES_GROWTH_SERVICES} className="mt-5" />
        </Reveal>
      </Container>
    </Section>
  );
}

/** Five steps, drawn as one continuous table rather than five cards. */
function Process() {
  return (
    <Section id="process" divided>
      <Container>
        <SectionHeader
          label="How we work"
          index="06"
          heading="Five steps, and you see the build the whole way through."
          lead="No black box. Each step has an output you can look at before the next one starts."
        />

        <RevealGroup
          as="ol"
          className="mt-[var(--vb-block)] border-t-2 border-vb-ink"
        >
          {WEBSITES_PROCESS.map((step) => (
            <RevealItem key={step.index} as="li">
              <ProcessStep
                as="div"
                index={step.index}
                title={step.title}
                body={step.body}
                meta={step.meta}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/** FAQ. The same array feeds the accordion and the FAQPage schema. */
function Questions() {
  return (
    <Section id="faq" tone="recessed" divided>
      <Container>
        <SectionHeader
          label="Questions"
          index="07"
          heading="The things people ask before they commit."
        />
        <Reveal className="mt-[var(--vb-block)]">
          <Faq items={WEBSITES_FAQ} idPrefix="websites-faq" />
        </Reveal>
      </Container>
    </Section>
  );
}
