import type { FaqEntry } from "@/components/v2/faq";
import type { FlowStep } from "@/components/v2/flow-diagram";

/**
 * Homepage content.
 *
 * The whole file is written to the brief's honesty constraint: there is no
 * project count, no retention figure, no revenue or hours-saved claim, no
 * client name and no testimonial, because none of those can be substantiated
 * yet. What replaces them is `HOME_ASSURANCES` — the things a client can check
 * for themselves during the work — which is a stronger argument than a number
 * nobody can verify anyway.
 */

export const HOME_HERO = {
  label: "Digital product studio",
  index: "01",
  heading: "We build websites, applications & AI systems.",
  // Carries the two things the heading cannot: who it is for, and what is
  // different. The old lead was a synonym swap of the heading plus the brand
  // name a third time — the eyebrow said "Veniaro", the wordmark sits ~70px
  // above it, and the positioning line was the smallest text in the hero.
  lead: "One in-house team for small and mid-size businesses: strategy, design, engineering and automation, with no agency seams for you to coordinate.",
  /**
   * Hero spec panel — the second column the homepage did not have.
   *
   * Every row is a fact asserted elsewhere on the site, not a claim invented
   * for the hero: the capability list is the three routes, the stack is named
   * on `/websites` and `/ai-automation`, and the last three restate
   * `HOME_ASSURANCES` in spec form. It replaces a bottom strip whose accent
   * squares were bullets on a list that was already gapped, and which repeated
   * the three capability names 114px above the section that names them again.
   */
  spec: [
    { term: "Capabilities", value: "Websites · Applications · AI" },
    { term: "Team", value: "One team, in-house" },
    { term: "Built with", value: "Next.js, TypeScript, n8n" },
    { term: "First look", value: "Clickable prototype" },
    { term: "Handover", value: "Your repo, your accounts" },
  ] as readonly { term: string; value: string }[],
} as const;

/** The three capabilities. Each card is a single link to its own route. */
export const HOME_CAPABILITIES: readonly {
  index: string;
  title: string;
  description: string;
  points: readonly string[];
  href: string;
  cta: string;
}[] = [
  {
    index: "01",
    title: "Websites",
    description:
      "Fast, findable sites built to be worked on rather than merely launched — and engineered so search engines and AI assistants can both read them.",
    points: [
      "Business and marketing sites",
      "Ecommerce",
      "Landing pages",
      "SEO, AEO and GEO",
    ],
    href: "/websites",
    cta: "Explore websites",
  },
  {
    index: "02",
    title: "Applications",
    description:
      "Internal tools, customer portals and dashboards shaped around how your operation actually runs, instead of bending the operation to fit a product.",
    points: [
      "Internal tools and admin panels",
      "Customer and client portals",
      "Dashboards and reporting",
      "Integrations between systems",
    ],
    href: "/applications",
    cta: "Explore applications",
  },
  {
    index: "03",
    title: "AI Automation",
    description:
      "Agents and workflows that take on the repetitive work — answering, qualifying, filing, following up — with a person kept in the loop where it matters.",
    points: [
      "WhatsApp and voice agents",
      "Workflow automation",
      "Lead pipelines",
      "AI content and imagery",
    ],
    href: "/ai-automation",
    cta: "Explore AI automation",
  },
] as const;

/** Why Veniaro. Four claims about how we work, none of them numerical. */
export const HOME_WHY: readonly {
  label: string;
  title: string;
  body: string;
}[] = [
  {
    label: "Team",
    title: "One team",
    body: "Strategy, design, engineering and automation sit with the same people. Nothing is passed to a subcontractor and nothing falls between two agencies blaming each other.",
  },
  {
    label: "Fit",
    title: "Built around your business",
    body: "We start from how your work actually happens, including the workarounds nobody documented. The software encodes your process rather than a template's idea of it.",
  },
  {
    label: "Longevity",
    title: "Designed to last",
    body: "Readable code, real documentation, tests where a silent failure would be expensive, and no proprietary wrapper you have to keep paying us for.",
  },
  {
    label: "Purpose",
    title: "Built to do something",
    body: "Every project has a job: a booking taken, an enquiry answered, an hour given back. Anything on the page that does not serve that job is decoration.",
  },
] as const;

/**
 * The interactive system visual: how the three capabilities become one working
 * loop. A diagram of a mechanism, not a screenshot of a product.
 */
export const HOME_FLOW: readonly FlowStep[] = [
  {
    id: "website",
    label: "Website",
    kicker: "The front door",
    body: "A fast, findable site that says clearly what you do and makes getting in touch obvious. It is measured on enquiries and orders, not on how it looks in a screenshot.",
  },
  {
    id: "lead",
    label: "Lead",
    kicker: "Someone gets in touch",
    body: "A form, a WhatsApp message, a phone call. The moment it arrives it becomes a record in one place rather than a notification three people might see.",
  },
  {
    id: "ai",
    label: "AI",
    kicker: "An agent responds",
    body: "The first reply goes out in seconds, at any hour. It answers what it can, asks for what it needs, and hands anything delicate to a person with the thread attached.",
  },
  {
    id: "automation",
    label: "Automation",
    kicker: "The work routes itself",
    body: "The lead is qualified, the appointment is booked, the record is written, the quote is drafted, the follow-up is scheduled. Nobody retypes anything into a second system.",
  },
  {
    id: "application",
    label: "Application",
    kicker: "Your team runs the work",
    body: "The job lives in software built for your process — the right fields, the right permissions, the exceptions your business actually has — instead of a spreadsheet somebody guards.",
  },
  {
    id: "business",
    label: "Business",
    kicker: "You can see the whole thing",
    body: "One source of truth means reporting stops beginning with an export. You get the picture without asking three people to reconcile their versions of it.",
  },
] as const;

/**
 * What stands in for a testimonial wall.
 *
 * Every line is something the client verifies during the project rather than
 * something they have to take on faith from a stranger's quote. This is the
 * section to extend when real proof exists — not to replace with invented
 * metrics in the meantime.
 */
export const HOME_ASSURANCES: readonly { term: string; body: string }[] = [
  {
    term: "You see it before it is built",
    body: "The screen the project lives or dies on is prototyped and clickable before anyone commits to building the rest. It is the cheapest place to be wrong.",
  },
  {
    term: "You watch it being built",
    body: "Work goes to a preview URL you can open at any time. Progress is something you look at, not a percentage on a status call.",
  },
  {
    term: "Nothing goes live untested",
    body: "Automated tests cover the parts where a silent failure costs money, and new automations run in shadow mode against the manual process before they are trusted.",
  },
  {
    term: "You own the result",
    body: "The repository, the hosting, the accounts and the documentation are in your name. Nothing about the handover requires you to keep working with us.",
  },
  {
    term: "We will tell you not to build it",
    body: "If a spreadsheet, an off-the-shelf tool or a simpler change would solve it, that is the advice you get — including when it means a smaller project for us.",
  },
] as const;

/**
 * Real output, shown instead of case studies.
 *
 * These are our own pipelines producing our own assets. That is a materially
 * different claim from a client showreel, and the copy says so explicitly.
 */
export const HOME_WORK = {
  label: "Work",
  index: "05",
  heading: "Our own output, not a client showreel.",
  lead: "Veniaro is new, and the brief we hold ourselves to rules out borrowing credibility. So instead of case studies we cannot yet publish, here is work produced by the pipelines we sell.",
  note: "Client projects get published here as case studies once the client has approved what we say about them — including the numbers. Until then this section stays honest and short.",
  videoTitle: "Short-form video, generated end to end",
  imageTitle: "Product imagery from three references",
} as const;

/** How we work. The five steps every project passes through. */
export const HOME_PROCESS: readonly {
  index: string;
  title: string;
  body: string;
  meta: string;
}[] = [
  {
    index: "01",
    title: "Discover",
    body: "We learn the business before the brief: what the site or system has to achieve, who uses it, what happens today, and what is genuinely in the way.",
    meta: "Output — scope, priorities, a plan with dates",
  },
  {
    index: "02",
    title: "Design",
    body: "Structure first, then surface. You see the real layout with real copy, and the one screen that carries the most risk is made clickable before it is built.",
    meta: "Output — design direction, key screens, prototype",
  },
  {
    index: "03",
    title: "Build",
    body: "Engineered in short cycles on a preview URL you can open whenever you like. Each cycle ends with something usable rather than a progress figure.",
    meta: "Output — working increments on a preview URL",
  },
  {
    index: "04",
    title: "Automate",
    body: "The repetitive work around the product gets wired up — replies, routing, records, reporting — with a person kept in the loop wherever a mistake would be costly.",
    meta: "Output — live workflows, escalation rules",
  },
  {
    index: "05",
    title: "Launch and optimise",
    body: "Migration, training and documentation, then measurement. What ships first is a starting position; the interesting improvements are the ones the data asks for.",
    meta: "Output — live system, handover, optional support",
  },
] as const;

export const HOME_FAQ: readonly FaqEntry[] = [
  {
    question: "What does Veniaro actually do?",
    answer:
      "Three things, with one team: we build websites, we build custom web applications, and we automate business processes with AI. Most projects touch more than one of those — a site that captures enquiries, an agent that answers them, and an application where the team works the resulting jobs — which is the reason we do not split them across separate agencies.",
  },
  {
    question: "Are you an AI company or a web studio?",
    answer:
      "Both, and deliberately. AI is useful when it sits inside a working system: a website to be found through, somewhere for the data to live, and a process worth automating. Selling only the AI part tends to produce clever demos that never make it into anyone's Monday.",
  },
  {
    question: "How do we start?",
    answer:
      "Tell us what you are trying to fix, in your own words, on the contact page or over WhatsApp. You get a straight answer about whether it is a website problem, a software problem, an automation problem or none of the above — and if we are not the right people, we will say so.",
  },
  {
    question: "What does a project cost?",
    answer:
      "Quoted per project once the scope is clear, because a number given before that is a guess dressed up as a quote. Cost tracks the number of screens, the integrations, and how messy the existing data is. If the scope does not fit your budget we will tell you which part to build first rather than quietly cutting quality.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Yes, and they are often where automation pays back fastest, because the manual work sits with the two or three people who can least afford to be doing it. The starting point is one process rather than a platform.",
  },
  {
    question: "Who owns the code and the accounts?",
    answer:
      "You do. Repositories, hosting, domains and third-party accounts are set up in your name, and the documentation is written so another team could take over. We would rather keep clients because the work is good than because leaving is painful.",
  },
] as const;
