import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/v2/button";
import { Card, ProcessStep, TermRow } from "@/components/v2/cards";
import { ChatTrigger } from "@/components/v2/chat-trigger";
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
  HOME_ASSURANCES,
  HOME_CAPABILITIES,
  HOME_FAQ,
  HOME_FLOW,
  HOME_HERO,
  HOME_PROCESS,
  HOME_WHY,
  HOME_WORK,
} from "@/constants/home";
import { IMAGE_GEN, UGC_VIDEOS } from "@/constants/media";
import { SITE_CTA } from "@/constants/nav";
import { buildMetadata, faqPageJsonLd, webpageJsonLd } from "@/lib/seo";

/**
 * The homepage.
 *
 * Owns `/` as of the V2 swap. The previous dark single-page site moved to
 * `app/(legacy)/legacy-home/page.tsx` — noindexed, kept only so the two can be
 * compared side by side — and the whole `(legacy)` group gets deleted at the
 * finish gate along with the section components it is the last consumer of.
 *
 * Structured data here is deliberately two nodes: `app/layout.tsx` already
 * emits Organization, WebSite, LocalBusiness and the services catalogue for
 * every route, so repeating them would hand crawlers duplicate entities.
 */
const PATH = "/";
const TITLE = "Websites, applications and AI systems";
const DESCRIPTION =
  "Veniaro builds websites, applications and AI systems for modern businesses. Strategy, design, engineering and automation — under one roof.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function HomePage() {
  return (
    <>
      <PageSchema />
      <Hero />
      <Capabilities />
      <Why />
      <SystemVisual />
      <Work />
      <Process />
      <Assurances />
      <Questions />
      <CtaBand
        // Default heading — the brief's closing line, so CtaBand owns it.
        body="Tell us what you are trying to fix. You will get a straight answer about whether it is a website, an application, an automation — or none of the above."
        secondary={{ label: "Talk to Veniaro AI", chat: true }}
      />
    </>
  );
}

/**
 * WebPage + FAQPage. See the file header for why nothing else belongs here.
 *
 * This is the one page that does not narrow `webpageJsonLd`'s `topics`: the
 * homepage really is about the whole capability set, so the default (the full
 * `SITE.keywords` list) is honest here and nowhere else.
 */
function PageSchema() {
  const graph: { id: string; node: object }[] = [
    {
      id: "webpage",
      node: webpageJsonLd({
        path: PATH,
        title: `${TITLE} | Veniaro`,
        description: DESCRIPTION,
      }),
    },
    { id: "faq", node: faqPageJsonLd(HOME_FAQ, PATH) },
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
 * Hero.
 *
 * Two columns, like the service routes — the homepage was the only page whose
 * hero was a headline and two buttons with a caption strip under it, which is
 * exactly the generic hero the brief rules out. The right column is a spec
 * panel of facts asserted elsewhere on the site, so it carries information
 * rather than texture.
 *
 * Deliberately NOT wrapped in `Reveal`. framer-motion writes `initial` into the
 * server HTML, so a revealed hero ships at `opacity: 0` and the first thing a
 * visitor sees depends on a JS chunk arriving — it also makes the h1 the LCP
 * element behind hydration. Reveals start at the next section, which is the
 * first thing that is actually scrolled to.
 */
function Hero() {
  return (
    <Section className="pb-[var(--vb-block)]">
      <Container>
        <div className="grid gap-[var(--vb-block)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div>
            <SectionLabel index={HOME_HERO.index}>{HOME_HERO.label}</SectionLabel>
            <Heading level="display" as="h1" className="mt-6">
              {HOME_HERO.heading}
            </Heading>
            <Lead className="mt-6 max-w-[58ch]">{HOME_HERO.lead}</Lead>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" arrow>
                <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
              </Button>
              {/* Was "Explore what we build" → `#capabilities`, i.e. a
                  same-weight button whose destination is what you get by
                  scrolling. Asking the assistant is a genuinely different
                  action and keeps the visitor on the page. */}
              <ChatTrigger label="Ask Veniaro AI" />
            </div>
          </div>

          <Card className="p-6 md:p-7">
            <p className="vb-label text-vb-ink">Studio spec</p>
            <dl className="mt-5 border-t-2 border-vb-ink">
              {HOME_HERO.spec.map((row) => (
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
        </div>
      </Container>
    </Section>
  );
}

/**
 * The three capabilities, as three full-width editorial rows.
 *
 * Was a 3-up card grid. The arithmetic is why it changed: at `md:grid-cols-3`
 * each card's content column is ~169px between 768 and 1024px, which set the
 * descriptions at roughly 21 characters per line and wrapped "AI Automation"
 * onto two lines — and at the widest viewport it still only reached ~41ch. Three
 * equal cards with a numeral, a title and four uppercased spec rows is also the
 * shape of every SaaS feature grid ever shipped.
 *
 * As rows: the capability name gets `vb-h1` (single words, so no wrap risk),
 * the description gets a real measure, and `points` becomes a `TagList` — the
 * system's existing device for "a list of named things" — instead of four more
 * tracked-uppercase lines. It stays distinct from the Process and Assurances
 * tables further down by scale rather than by inventing a new shape: ~2× the
 * row height and ~3× the type size.
 *
 * No lift on hover: a full-bleed row that moves 2px reads as a glitch, so the
 * affordance is a background change plus the arrow that was already there.
 */
function Capabilities() {
  return (
    <Section
      id="capabilities"
      tone="recessed"
      divided
      // Second half of the hero rhythm pair: the hero carries
      // `pb-[var(--vb-block)]`, so the section that joins it takes the matching
      // `pt`. All three service routes already do this on their section 02; the
      // homepage was the one page where the hero tightened its bottom and the
      // next section then opened with a full `--vb-section-y`.
      className="pt-[var(--vb-block)]"
    >
      <Container>
        <SectionHeader
          label="What we build"
          index="02"
          heading="Three capabilities. One team."
          lead="Most projects touch more than one of these, which is the reason we do not split them across separate agencies and leave you to coordinate the seams."
        />

        <RevealGroup
          as="ul"
          className="mt-[var(--vb-block)] border-t-2 border-vb-ink"
        >
          {HOME_CAPABILITIES.map((item) => (
            <RevealItem
              key={item.title}
              as="li"
              className="group/cap relative grid gap-x-10 gap-y-6 border-b-2 border-vb-ink py-[var(--vb-block)] transition-colors duration-[var(--vb-dur)] hover:bg-vb-paper lg:grid-cols-[7rem_minmax(0,22ch)_minmax(0,1fr)]"
            >
              <Link
                href={item.href}
                className="absolute inset-0 z-10"
                aria-label={item.cta}
              />
              <IndexNumeral value={item.index} className="lg:pt-3" />
              <div>
                <h3 className="vb-h1">{item.title}</h3>
                <p className="vb-label mt-6 flex items-center gap-2 text-vb-ink">
                  {item.cta}
                  <span
                    aria-hidden
                    className="transition-transform duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/cap:translate-x-1"
                  >
                    &rarr;
                  </span>
                </p>
              </div>
              <div>
                <p className="vb-lead max-w-[58ch]">{item.description}</p>
                <TagList items={item.points} className="mt-7" />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/**
 * Why Veniaro. Four claims about how the work is done — no metric slot
 * anywhere, so this section cannot later drift into invented statistics.
 *
 * Drawn as one sealed grid rather than four shadowed cards. Four short claims
 * are one statement in four parts, and the identical `gap-5` four-up card band
 * was also running on `/websites` and `/applications`, so a visitor met the
 * same object three times in two clicks. Closing the gutters also returns ~60px
 * of measure per cell, which mattered: at `lg:grid-cols-4` the body copy was
 * sitting at roughly 23 characters per line between 1024 and 1280px. Hence
 * `xl` rather than `lg` for the four-column step.
 */
function Why() {
  return (
    <Section divided>
      <Container>
        <SectionHeader
          label="Why Veniaro"
          index="03"
          heading="Built by one team, around your business."
          lead="Four things we hold every project to. None of them are numbers we cannot show you."
        />

        <RevealGroup
          as="ul"
          className="mt-[var(--vb-block)] grid border-l-2 border-t-2 border-vb-ink sm:grid-cols-2 xl:grid-cols-4"
        >
          {HOME_WHY.map((item) => (
            <RevealItem
              key={item.title}
              as="li"
              className="flex flex-col border-b-2 border-r-2 border-vb-ink bg-vb-paper p-6"
            >
              <p className="vb-label mb-5 text-vb-ink">{item.label}</p>
              <h3 className="vb-h3">{item.title}</h3>
              <p className="mt-3 text-vb-small text-vb-body">{item.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/**
 * The interactive system visual, on ink.
 *
 * Six nodes explaining how a site, an agent, an automation and an application
 * become one loop. A diagram of a mechanism — not a screenshot of a product we
 * have not shipped.
 */
function SystemVisual() {
  return (
    <Section id="system" tone="ink" divided>
      <Container>
        <SectionHeader
          label="How it fits together"
          index="04"
          heading="One system, not three purchases."
          lead="Press any stage to see what it does. Most businesses already have some of this working and one link missing — usually the one between the enquiry arriving and anybody acting on it."
        />
        <Reveal className="mt-[var(--vb-block)]">
          <FlowDiagram
            steps={HOME_FLOW}
            ariaLabel="How a Veniaro system fits together, from website to business"
          />
        </Reveal>
      </Container>
    </Section>
  );
}

/**
 * Work.
 *
 * Veniaro has no client case studies it is allowed to publish yet, and the
 * brief rules out borrowing credibility, so this section shows the only work we
 * can stand behind without a client's permission: output from our own pipelines,
 * labelled as exactly that. No logo wall, no invented results.
 *
 * Nothing here autoloads — the videos are click-to-play behind generated
 * posters, and every image carries its intrinsic size so the section reserves
 * its space.
 */
function Work() {
  return (
    <Section tone="recessed" divided>
      <Container>
        <SectionHeader
          label={HOME_WORK.label}
          index={HOME_WORK.index}
          heading={HOME_WORK.heading}
          lead={HOME_WORK.lead}
        />

        <Reveal className="mt-[var(--vb-block)]">
          {/* h3, not a styled <p>: these name the two groups inside the Work
              section, so the outline should show them. They used to render at
              `.vb-label` — the same 0.7rem tracked-uppercase mono as the "05
              WORK" eyebrow 56px above, so a reader could not tell a subsection
              heading from a section label. Same semantics, real visual step. */}
          <h3 className="vb-h3 border-t-2 border-vb-ink pt-5">
            {HOME_WORK.videoTitle}
          </h3>
          {/* Capped. At `lg:grid-cols-3` across the full container these three
              9:16 frames were ~384×683px each, making the section the tallest on
              the page — and it is the section whose own copy admits it is
              standing in for case studies we cannot publish yet. */}
          <ul className="mt-5 grid max-w-[820px] gap-5 sm:grid-cols-3">
            {UGC_VIDEOS.map((asset) => (
              <li key={asset.id} className="flex">
                <VideoFrame asset={asset} className="size-full" />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-[var(--vb-block)]">
          <h3 className="vb-h3 border-t-2 border-vb-ink pt-5">
            {HOME_WORK.imageTitle}
          </h3>
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
            {/* One column until `sm`. Three 3:4 frames across a 320px screen
                leave ~47px of caption width, and the mono label cannot wrap
                below its longest word — it escaped the frame instead. */}
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 28vw, 90vw"
                  />
                </li>
              ))}
            </ul>
            <ImageFrame
              src={IMAGE_GEN.output.src}
              alt={IMAGE_GEN.output.alt}
              width={IMAGE_GEN.output.width}
              height={IMAGE_GEN.output.height}
              label={IMAGE_GEN.output.label}
              sizes="(min-width: 1024px) 32vw, 90vw"
            />
          </div>
        </Reveal>

        {/* Was `.vb-meta` — 0.72rem mono, muted, the smallest text on the page.
            This is the caveat that explains why there are no case studies, i.e.
            the most load-bearing trust statement here. If it matters enough to
            say, it matters enough to read. */}
        <p className="mt-10 max-w-[68ch] border-t-2 border-vb-ink pt-5 text-vb-small text-vb-body">
          {HOME_WORK.note}
        </p>
      </Container>
    </Section>
  );
}

/** How we work. The anchor the footer links to as `/#how-we-work`. */
function Process() {
  return (
    <Section id="how-we-work" divided>
      <Container>
        <SectionHeader
          label="How we work"
          index="06"
          heading="Five steps, and you see the work at every one."
          lead="The same sequence whether the project is a site, an application or an automation. Every step ends in something you can open rather than a percentage on a status call."
        />

        <RevealGroup as="ol" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {HOME_PROCESS.map((step) => (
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

/**
 * What stands in for a testimonial wall.
 *
 * Five things the client verifies during the project instead of five quotes
 * they would have to take on faith. Rendered as bordered rows so it reads as a
 * list of terms — closer to a guarantee than to marketing.
 */
function Assurances() {
  return (
    <Section tone="recessed" divided>
      <Container>
        <SectionHeader
          label="What you can hold us to"
          index="07"
          // No lead. It said "Veniaro is new, so there is no wall of quotes
          // here" — which is what the heading already says. Cutting it drops
          // this opener to two lines and breaks the metronome of seven
          // identical label/index/heading/lead blocks down the page.
          heading="No testimonials yet. These are checkable instead."
        />

        <RevealGroup as="ul" className="mt-[var(--vb-block)] border-t-2 border-vb-ink">
          {HOME_ASSURANCES.map((item, i) => (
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

/**
 * FAQ. The anchor the footer links to as `/#faq`, and the same array that feeds
 * the FAQPage schema above.
 *
 * `width="narrow"` because an accordion row is a label and a control: at full
 * container width the question sat at the left edge and its +/- toggle ~1150px
 * away, with half a metre of paper between them. It also visibly narrows the
 * page's last content block, which breaks up three consecutive full-width
 * bordered-row tables (process, assurances, questions).
 */
function Questions() {
  return (
    <Section id="faq" divided>
      <Container width="narrow">
        <SectionHeader
          label="Questions"
          index="08"
          heading="The things people ask first."
        />
        <Reveal className="mt-[var(--vb-block)]">
          <Faq items={HOME_FAQ} idPrefix="home-faq" />
        </Reveal>
      </Container>
    </Section>
  );
}




