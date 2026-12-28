import type { Metadata } from "next";
import Link from "next/link";
import { AudioFrame } from "@/components/v2/audio-frame";
import { Button } from "@/components/v2/button";
import { Card, ProcessStep, StackRow, TermRow } from "@/components/v2/cards";
import { CtaBand } from "@/components/v2/cta-band";
import { Faq } from "@/components/v2/faq";
import { FlowDiagram } from "@/components/v2/flow-diagram";
import { ImageFrame } from "@/components/v2/image-frame";
import { Container, Section } from "@/components/v2/layout-primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/v2/reveal";
import { SectionHeader } from "@/components/v2/section-header";
import { Heading, IndexNumeral, Lead, SectionLabel, TagList } from "@/components/v2/type";
import { VideoFrame } from "@/components/v2/video-frame";
import {
  AI_ANATOMY,
  AI_CANDIDATES,
  AI_FAQ,
  AI_GUARDRAILS,
  AI_HERO,
  AI_PROCESS,
  AI_STACK,
  AI_SYSTEMS,
  type AiSystem,
} from "@/constants/ai-automation";
import { IMAGE_GEN, UGC_VIDEOS, VOICE_DEMO } from "@/constants/media";
import { SITE_CTA } from "@/constants/nav";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqPageJsonLd,
  servicePageJsonLd,
  webpageJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

const PATH = "/ai-automation";
const TITLE = "AI automation";
// Under ~155 characters — see the note on the same constant in /websites. The
// previous 178-character version lost its whole closing clause in the snippet,
// which was the part that said the work plugs into systems you already run.
const DESCRIPTION =
  "Veniaro builds AI agents and automated workflows — WhatsApp and voice agents, business automation, lead pipelines, AI content — wired into your own tools.";
/** What this page is about, for `WebPage.about`. Only topics it truly answers. */
const TOPICS = [
  "AI Automation",
  "AI WhatsApp Automation",
  "AI Voice Calling",
  "AI Receptionist",
  "AI Workflow Automation",
  "Business Automation",
  "CRM Automation",
  "Lead Generation Automation",
  "AI Marketing",
  "AI Image Generation",
] as const;

export const metadata: Metadata = buildMetadata({
  // buildMetadata appends " | Veniaro" — don't repeat it here.
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/** The six systems, flattened for the Service schema's OfferCatalog. */
const OFFERINGS = AI_SYSTEMS.map((system) => system.name);

export default function AiAutomationPage() {
  return (
    <>
      <PageSchema />
      <Hero />
      <Anatomy />
      <Systems />
      <Guardrails />
      <Stack />
      <Process />
      <Questions />
      <CtaBand
        heading="What should we automate first?"
        body="Tell us which task eats the most hours. We will tell you whether it is a good candidate, and what the first working version looks like."
        // Short label on purpose: buttons are `whitespace-nowrap`, and the
        // longer "See application development" was wider than a 320px screen.
        secondary={{ label: "See applications", href: "/applications" }}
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
        { name: "AI Automation", href: PATH },
      ]),
    },
    {
      id: "service",
      node: servicePageJsonLd({
        name: "AI Automation",
        serviceType: "AI agents and business process automation",
        description: DESCRIPTION,
        path: PATH,
        offerings: OFFERINGS,
      }),
    },
    { id: "faq", node: faqPageJsonLd(AI_FAQ, PATH) },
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
 * Hero. The second column is a qualification test, not a feature list: the
 * five conditions under which automation is actually worth paying for. Saying
 * when *not* to automate is the more credible position, and it pre-empts the
 * enquiries that would waste both sides' time.
 */
function Hero() {
  return (
    <Section className="pb-[var(--vb-block)]">
      <Container>
        <div className="grid gap-[var(--vb-block)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index={AI_HERO.index}>{AI_HERO.label}</SectionLabel>
            <Heading level="h1" as="h1" className="mt-6 max-w-[20ch]">
              {AI_HERO.heading}
            </Heading>
            <Lead className="mt-6 max-w-[58ch]">{AI_HERO.lead}</Lead>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" arrow>
                <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
              </Button>
              <Button asChild variant="quiet" size="lg">
                <Link href={AI_HERO.secondary.href}>{AI_HERO.secondary.label}</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="p-6 md:p-7">
              <p className="vb-label text-vb-ink">{AI_CANDIDATES.title}</p>
              <ul className="mt-5 border-t-2 border-vb-ink">
                {AI_CANDIDATES.items.map((item) => (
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

/**
 * How every automation is wired, as one interactive chain.
 *
 * Reuses the FlowDiagram rather than inventing a second diagram language: the
 * homepage uses it to connect the three capabilities, this page uses it to
 * explain the inside of a single workflow. Nothing animates on its own.
 */
function Anatomy() {
  return (
    <Section tone="recessed" divided className="pt-[var(--vb-block)]">
      <Container>
        <SectionHeader
          label="How it works"
          index="02"
          heading="Six steps, and the same six every time."
          lead="An automation is not a black box with a model in it. It is a chain you can point at, and the two most important links are the hand-off to a person and the record it leaves behind."
        />
        <Reveal className="mt-[var(--vb-block)]">
          <FlowDiagram
            steps={AI_ANATOMY}
            ariaLabel="The six stages of a Veniaro automation"
          />
        </Reveal>
      </Container>
    </Section>
  );
}

/**
 * The six systems. One Section rather than six, so the anchors in the footer
 * land inside a single continuous argument; each block carries its own id and
 * `scroll-mt` so a deep link does not park the heading under the sticky header.
 *
 * Blocks alternate which side the spec card sits on. That is the only variation
 * — the internal structure of every block is identical, which is what makes six
 * of them readable rather than exhausting.
 */
function Systems() {
  return (
    <Section id="systems" divided>
      <Container>
        <SectionHeader
          label="What we build"
          index="03"
          heading="Six systems, each replacing a specific kind of manual work."
          lead="Every one starts as a single workflow. None of them require you to buy the other five."
        />

        {/* Said once, in prose, rather than repeated inside all six blocks:
            the illustrations describe behaviour, not delivered client work. */}
        <p className="vb-meta mt-8 max-w-[68ch] leading-relaxed text-vb-muted">
          The illustration in each block describes how that system behaves once
          it is running. They are not client case studies — we publish those
          only with the client&apos;s approval, and with their numbers.
        </p>

        <div className="mt-[var(--vb-block)] grid gap-[var(--vb-block)]">
          {AI_SYSTEMS.map((system, i) => (
            <SystemBlock key={system.id} system={system} flipped={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/**
 * One system. Narrative on one side, spec card on the other, media underneath
 * where a real asset exists — and nothing where one does not, rather than a
 * decorative mockup standing in for work.
 */
function SystemBlock({ system, flipped }: { system: AiSystem; flipped: boolean }) {
  return (
    <Reveal>
      <article
        id={system.id}
        className="scroll-mt-28 border-t-2 border-vb-ink pt-8 md:pt-10"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={cn(flipped && "lg:order-2")}>
            <div className="flex items-baseline justify-between gap-4">
              <IndexNumeral value={system.index} />
              <span className="vb-label">System</span>
            </div>

            <h3 className="vb-h2-card mt-5">{system.name}</h3>
            <p className="vb-lead mt-4 max-w-[46ch]">{system.summary}</p>

            <p className="vb-label mt-8 text-vb-ink">The problem</p>
            <p className="mt-3 max-w-[68ch] text-vb-small text-vb-body">
              {system.problem}
            </p>

            {/* "Illustration", not "Example". These paragraphs are written in
                the indicative — "the agent books one, nobody on the team
                touched it" — which a reader will fairly read as a job we have
                already run for a clinic. They are descriptions of how the
                system behaves. The label is the only thing separating the two
                readings, so it has to be unambiguous, and the section footnote
                says so once in prose. */}
            <div className="mt-8 border-l-2 border-vb-accent bg-vb-paper-2 p-5">
              <p className="vb-label text-vb-ink">Illustration</p>
              <p className="mt-3 text-vb-small text-vb-body">{system.example}</p>
            </div>

            <div className="mt-8">
              <Button asChild variant="quiet" arrow>
                <Link href={SITE_CTA.href}>Talk about this one</Link>
              </Button>
            </div>
          </div>

          <Card flat className={cn("p-6 md:p-7", flipped && "lg:order-1")}>
            <p className="vb-label text-vb-ink">How it works</p>
            <ol className="mt-5 border-t-2 border-vb-ink">
              {system.how.map((step, n) => (
                <li
                  key={step}
                  className="flex gap-4 border-b-2 border-vb-ink py-3.5 text-vb-small text-vb-body"
                >
                  <span className="vb-label shrink-0 pt-1">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="vb-label mt-7 text-vb-ink">What it automates</p>
            <TagList items={system.automates} className="mt-4" />

            {system.note ? (
              <p className="vb-meta mt-7 border-t-2 border-vb-ink pt-4 leading-relaxed text-vb-muted">
                {system.note}
              </p>
            ) : null}
          </Card>
        </div>

        <SystemMedia id={system.id} />
      </article>
    </Reveal>
  );
}

/**
 * Real media, and only where it exists.
 *
 * Three of the six systems have genuine assets: the voice sample, the UGC
 * videos produced with our own pipeline, and the image generation with its
 * actual inputs and output. The other three get nothing — the brief rules out
 * fake UI used as decoration, and an empty column is more honest than a
 * screenshot of a product we have not shipped.
 *
 * Nothing here autoloads: the videos are click-to-play behind generated
 * posters, and the audio carries `preload="none"`.
 */
function SystemMedia({ id }: { id: string }) {
  if (id === "voice-agents") {
    return (
      <AudioFrame
        className="mt-8 max-w-[38rem]"
        src={VOICE_DEMO.src}
        label={VOICE_DEMO.label}
        meta="Press play"
      />
    );
  }

  if (id === "ai-marketing") {
    return (
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {UGC_VIDEOS.map((asset) => (
          <li key={asset.id} className="flex">
            <VideoFrame asset={asset} className="size-full" />
          </li>
        ))}
      </ul>
    );
  }

  if (id === "image-generation") {
    return (
      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <p className="vb-label text-vb-ink">Three references in</p>
          {/* One column until `sm` — see the same grid on the homepage: three
              captioned frames do not fit a 320px screen. */}
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {IMAGE_GEN.inputs.map((input) => (
              <li key={input.src} className="flex">
                <ImageFrame
                  className="size-full"
                  src={input.src}
                  alt={input.alt}
                  width={input.width}
                  height={input.height}
                  ratio="3 / 4"
                  label={input.label}
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 90vw"
                />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="vb-label text-vb-ink">One image out</p>
          <ImageFrame
            className="mt-4"
            src={IMAGE_GEN.output.src}
            alt={IMAGE_GEN.output.alt}
            width={IMAGE_GEN.output.width}
            height={IMAGE_GEN.output.height}
            label={IMAGE_GEN.output.label}
            sizes="(min-width: 1024px) 30vw, 90vw"
          />
        </div>
      </div>
    );
  }

  return null;
}

/**
 * Guardrails, on ink.
 *
 * The section that earns the work. Anyone can wire an API to a language model;
 * the reason a business can let one touch real records is everything on this
 * list, and stating it as scope pre-empts the question rather than waiting for
 * it in a meeting.
 */
function Guardrails() {
  return (
    <Section id="guardrails" tone="ink" divided>
      <Container>
        <SectionHeader
          label="How we keep it safe"
          index="04"
          heading="Automation you can let near real records."
          lead="An automation that acts on your business needs limits before it needs features. None of these are optional, and none of them are billed as an upgrade."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {AI_GUARDRAILS.map((item, i) => (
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

/** The toolchain, as a bordered table. Named tools, not a logo wall. */
function Stack() {
  return (
    <Section tone="recessed" divided>
      <Container>
        <SectionHeader
          label="Toolchain"
          index="05"
          heading="Orchestration you could hire someone else to maintain."
          lead="We build on tools with documentation and a hiring pool, not on a private framework only we understand."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {AI_STACK.map((group) => (
            <RevealItem key={group.label} as="li">
              <StackRow as="div" label={group.label} items={group.items} />
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 max-w-[68ch] text-vb-small text-vb-body">
          If the automation needs a screen for people to work in, that is{" "}
          <Link className="vb-link" href="/applications">
            application development
          </Link>
          . If it needs a public front door first, that is{" "}
          <Link className="vb-link" href="/websites">
            website development
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}

/** Five steps. Shadow mode is the one that makes the rest safe. */
function Process() {
  return (
    <Section id="process" divided>
      <Container>
        <SectionHeader
          label="How we work"
          index="06"
          heading="One loop at a time, proved before it is trusted."
          lead="No department-wide rollout on day one. The first automation is small enough to judge and complete enough to be useful on its own."
        />

        <RevealGroup as="ol" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {AI_PROCESS.map((step) => (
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
          <Faq items={AI_FAQ} idPrefix="ai-automation-faq" />
        </Reveal>
      </Container>
    </Section>
  );
}
