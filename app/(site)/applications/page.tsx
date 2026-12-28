import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/v2/button";
import { Card, ProcessStep, StackRow, TermRow, ValueCard } from "@/components/v2/cards";
import { CtaBand } from "@/components/v2/cta-band";
import { Faq } from "@/components/v2/faq";
import { Container, Section } from "@/components/v2/layout-primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/v2/reveal";
import { SectionHeader } from "@/components/v2/section-header";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import {
  APPLICATIONS_CASE,
  APPLICATIONS_FAQ,
  APPLICATIONS_FOUNDATIONS,
  APPLICATIONS_HERO,
  APPLICATIONS_KINDS,
  APPLICATIONS_PROCESS,
  APPLICATIONS_SIGNALS,
  APPLICATIONS_STACK,
} from "@/constants/applications";
import { SITE_CTA } from "@/constants/nav";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqPageJsonLd,
  servicePageJsonLd,
  webpageJsonLd,
} from "@/lib/seo";

const PATH = "/applications";
const TITLE = "Application development";
const DESCRIPTION =
  "Veniaro builds custom web applications — internal tools, customer portals, dashboards and integrations — shaped around how your business actually works.";
/** What this page is about, for `WebPage.about`. Only topics it truly answers. */
const TOPICS = [
  "Application Development",
  "Custom Web Applications",
  "Internal Tools",
  "Customer Portals",
  "Dashboards and Reporting",
  "API Integration",
  "Software Architecture",
] as const;

export const metadata: Metadata = buildMetadata({
  // buildMetadata appends " | Veniaro" — don't repeat it here.
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/** Flattened for the Service schema's OfferCatalog. */
const OFFERINGS = APPLICATIONS_KINDS.flatMap((group) => group.items);

export default function ApplicationsPage() {
  return (
    <>
      <PageSchema />
      <Hero />
      <TheCase />
      <WhatWeBuild />
      <Stack />
      <Foundations />
      <Process />
      <Questions />
      <CtaBand
        // Default heading — see the comment in /websites.
        body="Describe the process that is costing you time. We will tell you whether software is the answer, and what the first useful slice of it looks like."
        secondary={{ label: "See AI automation", href: "/ai-automation" }}
      />
    </>
  );
}

/** Route-level structured data, server-rendered so crawlers see it first paint. */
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
        { name: "Applications", href: PATH },
      ]),
    },
    {
      id: "service",
      node: servicePageJsonLd({
        name: "Application Development",
        serviceType: "Custom software and web application development",
        description: DESCRIPTION,
        path: PATH,
        offerings: OFFERINGS,
      }),
    },
    { id: "faq", node: faqPageJsonLd(APPLICATIONS_FAQ, PATH) },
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
 * Hero. The second column is a recognition test rather than a sales panel: if
 * three of the five lines describe the reader's week, they are the audience.
 * Framed as symptoms of their situation, never as claims about ours.
 */
function Hero() {
  return (
    <Section className="pb-[var(--vb-block)]">
      <Container>
        <div className="grid gap-[var(--vb-block)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index={APPLICATIONS_HERO.index}>
              {APPLICATIONS_HERO.label}
            </SectionLabel>
            <Heading level="h1" as="h1" className="mt-6 max-w-[20ch]">
              {APPLICATIONS_HERO.heading}
            </Heading>
            <Lead className="mt-6 max-w-[58ch]">{APPLICATIONS_HERO.lead}</Lead>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" arrow>
                <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
              </Button>
              <Button asChild variant="quiet" size="lg">
                <Link href={APPLICATIONS_HERO.secondary.href}>
                  {APPLICATIONS_HERO.secondary.label}
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="p-6 md:p-7">
              <p className="vb-label text-vb-ink">{APPLICATIONS_SIGNALS.title}</p>
              <ul className="mt-5 border-t-2 border-vb-ink">
                {APPLICATIONS_SIGNALS.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b-2 border-vb-ink py-3.5 text-vb-small text-vb-body"
                  >
                    <span aria-hidden className="mt-2 block size-2 shrink-0 bg-vb-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/** The argument for building rather than buying. Structural, not numerical. */
function TheCase() {
  return (
    <Section tone="recessed" divided className="pt-[var(--vb-block)]">
      <Container>
        <SectionHeader
          label="Why custom"
          index="02"
          heading="Buy the boring parts. Build the part that is yours."
          lead="Accounting, email and payments are solved — keep paying for those. It is the process nobody else runs the way you do that deserves software of its own."
        />
        <RevealGroup
          as="ul"
          className="mt-[var(--vb-block)] grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {APPLICATIONS_CASE.map((item) => (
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

/** Three groups, split by who uses the thing. */
function WhatWeBuild() {
  return (
    <Section id="what-we-build" divided>
      <Container>
        <SectionHeader
          label="What we build"
          index="03"
          heading="Internal tools, customer platforms, and the data in between."
          lead="Three kinds of application, one engineering standard behind all of them."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] grid gap-5 md:grid-cols-3">
          {APPLICATIONS_KINDS.map((group) => (
            <RevealItem key={group.group} as="li" className="flex">
              <Card className="size-full p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="vb-h2-card">{group.group}</h3>
                  <span className="vb-label">{group.index}</span>
                </div>
                <p className="mt-4 text-vb-small text-vb-body">{group.body}</p>
                <ul className="mt-6 border-t-2 border-vb-ink">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="vb-meta border-b-2 border-vb-ink py-3 uppercase leading-relaxed tracking-[0.09em] text-vb-muted last:border-b-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 max-w-[68ch] text-vb-small text-vb-body">
          If the job is a public-facing site rather than a system people log
          into, that is{" "}
          <Link className="vb-link" href="/websites">
            website development
          </Link>
          . If it is a process that should run without anyone opening a screen at
          all, that is{" "}
          <Link className="vb-link" href="/ai-automation">
            AI automation
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}

/**
 * The toolchain, as a bordered table. Named tools rather than a logo wall —
 * these are the things we actually reach for, and the list is short on purpose.
 */
function Stack() {
  return (
    <Section tone="recessed" divided>
      <Container>
        <SectionHeader
          label="Toolchain"
          index="04"
          heading="Modern where it helps, boring where it counts."
          lead="Nothing exotic in the foundations. The interesting decisions belong in your domain logic, not in the framework list."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {APPLICATIONS_STACK.map((group) => (
            <RevealItem key={group.label} as="li">
              <StackRow as="div" label={group.label} items={group.items} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/**
 * Non-negotiables, on ink.
 *
 * This is the section that earns the project: the parts a cheap build omits,
 * named as scope before anyone asks. Auth, audit and backups are stated
 * explicitly because an application without them is a liability, not an asset.
 */
function Foundations() {
  return (
    <Section id="foundations" tone="ink" divided>
      <Container>
        <SectionHeader
          label="Included in every build"
          index="05"
          heading="The parts a cheap build leaves out."
          lead="None of these are line items you can decline, because each one is something you would otherwise discover the hard way — usually about eighteen months in."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {APPLICATIONS_FOUNDATIONS.map((item, i) => (
            <RevealItem key={item.term} as="li">
              <TermRow
                as="div"
                index={String(i + 1).padStart(2, "0")}
                term={item.term}
                body={item.body}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/** Five steps. The prototype and the pilot are the two that de-risk the build. */
function Process() {
  return (
    <Section id="process" divided>
      <Container>
        <SectionHeader
          label="How we work"
          index="06"
          heading="Prototype the risky part before building the rest."
          lead="Every step produces something you can use or judge. You are never asked to approve a percentage."
        />

        <RevealGroup as="ol" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {APPLICATIONS_PROCESS.map((step) => (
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
          <Faq items={APPLICATIONS_FAQ} idPrefix="applications-faq" />
        </Reveal>
      </Container>
    </Section>
  );
}
