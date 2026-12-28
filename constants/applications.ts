import type { FaqEntry } from "@/components/v2/faq";

/**
 * /applications route content.
 *
 * Nothing here claims a product we have shipped or a client we have worked
 * with. The page argues from process and engineering standards, which are
 * verifiable, rather than from outcomes, which would have to be invented.
 * The `SIGNALS` block is deliberately written as symptoms the reader
 * recognises in their own business — not as a claim about ours.
 */

export const APPLICATIONS_HERO = {
  label: "Applications",
  index: "01",
  heading: "Software built around your business.",
  lead: "Internal tools, customer portals and dashboards shaped around how your operation actually runs — instead of bending the operation to fit someone else's product.",
  secondary: { label: "See what we build", href: "#what-we-build" },
} as const;

/** Hero panel: the symptoms that usually mean off-the-shelf has run out. */
export const APPLICATIONS_SIGNALS = {
  title: "You probably need this if",
  items: [
    "The real system of record is a spreadsheet somebody guards",
    "The same data gets typed into two tools every day",
    "Your process only works because one person remembers it",
    "You pay per seat for software you use a tenth of",
    "Reporting means exporting to Excel first",
  ],
} as const;

/** Why custom, argued structurally — no cost or time savings claimed. */
export const APPLICATIONS_CASE: readonly {
  label: string;
  title: string;
  body: string;
}[] = [
  {
    label: "Fit",
    title: "Shaped to your process",
    body: "Off-the-shelf tools encode someone else's workflow. A custom application encodes yours — the same steps, names and rules your team already uses, with the exceptions your business actually has.",
  },
  {
    label: "Ownership",
    title: "An asset, not a subscription",
    body: "The codebase is yours. No per-seat licence that scales with headcount, no feature you depend on being deprecated, no vendor deciding your roadmap.",
  },
  {
    label: "Data",
    title: "One place, one truth",
    body: "Records live in a single database you control, so reporting does not begin with an export and reconciling two systems stops being someone's job.",
  },
  {
    label: "Change",
    title: "It moves when you do",
    body: "New service line, new rule, new market — the software changes with a deployment rather than a support ticket and a wait for the vendor's next release.",
  },
] as const;

/** What we build, grouped by who uses it. */
export const APPLICATIONS_KINDS: readonly {
  index: string;
  group: string;
  body: string;
  items: readonly string[];
}[] = [
  {
    index: "01",
    group: "Internal operations",
    body: "The tools your team lives in all day. Built for speed of entry and for the edge cases a generic CRM refuses to model.",
    items: [
      "Admin panels and internal tools",
      "Job, order and ticket management",
      "Inventory and stock control",
      "Quoting, invoicing and approvals",
    ],
  },
  {
    index: "02",
    group: "Customer-facing",
    body: "Anything your customers log into. Accounts, permissions, payments and email wired properly rather than bolted on.",
    items: [
      "Client and customer portals",
      "Booking and scheduling systems",
      "Membership and subscription platforms",
      "Marketplaces and multi-party flows",
    ],
  },
  {
    index: "03",
    group: "Data and decisions",
    body: "Turning records you already hold into something a person can act on, and taking the manual steps out of the middle.",
    items: [
      "Operational dashboards and reporting",
      "Integrations between systems you already run",
      "Document and file pipelines",
      "AI-assisted steps inside existing workflows",
    ],
  },
] as const;

/** The toolchain. Deliberately unremarkable where it counts. */
export const APPLICATIONS_STACK: readonly { label: string; items: readonly string[] }[] = [
  {
    label: "Interface",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Server and data",
    items: ["Node.js", "Postgres", "Prisma", "Edge and serverless functions"],
  },
  {
    label: "AI where it helps",
    items: ["LLM APIs", "Retrieval over your own documents", "Structured extraction", "Human review steps"],
  },
  {
    label: "Infrastructure",
    items: ["Vercel", "AWS", "Cloudflare", "GitHub Actions"],
  },
] as const;

/**
 * Non-negotiables. These are the parts a cheap build leaves out and the client
 * discovers eighteen months later, so they are stated up front as scope.
 */
export const APPLICATIONS_FOUNDATIONS: readonly { term: string; body: string }[] = [
  {
    term: "Accounts and roles",
    body: "Real authentication, with permissions modelled on your actual roles. Nobody shares a login.",
  },
  {
    term: "Audit trail",
    body: "Who changed what, and when. Required the first time a number is disputed.",
  },
  {
    term: "Backups and recovery",
    body: "Automated backups with a restore procedure that has been tested, not assumed.",
  },
  {
    term: "Separate environments",
    body: "A staging copy to try changes on, so nobody experiments in production.",
  },
  {
    term: "Tests on the risky parts",
    body: "Automated coverage wherever a silent failure would be expensive — money, stock, permissions, integrations.",
  },
  {
    term: "Monitoring and alerts",
    body: "You find out something broke from us, not from a customer.",
  },
  {
    term: "Documentation",
    body: "How it works, how to run it, how to deploy it — written for whoever comes after us.",
  },
] as const;

/** How an application project runs. */
export const APPLICATIONS_PROCESS: readonly {
  index: string;
  title: string;
  body: string;
  meta: string;
}[] = [
  {
    index: "01",
    title: "Map the process",
    body: "We sit with the people who do the work and write down what actually happens, including the workarounds. Most of the value of a build is decided here.",
    meta: "Output — process map, data model, scope",
  },
  {
    index: "02",
    title: "Prototype the hard screen",
    body: "We build the one screen the whole thing lives or dies on, clickable, before committing to the rest. Cheap place to be wrong.",
    meta: "Output — clickable prototype",
  },
  {
    index: "03",
    title: "Build in slices",
    body: "Working software in short cycles, each one a piece you can use rather than a percentage on a chart. Deployed to a preview you can open any time.",
    meta: "Output — usable increments",
  },
  {
    index: "04",
    title: "Pilot with real work",
    body: "A small group runs real cases through it while the old process still exists. We fix what the pilot finds before anyone depends on it.",
    meta: "Output — pilot findings, fixes",
  },
  {
    index: "05",
    title: "Launch, then keep going",
    body: "Data migrated, team trained, documentation handed over. Software that is used changes; we support it month to month if you want that.",
    meta: "Output — live system, handover, optional support",
  },
] as const;

export const APPLICATIONS_FAQ: readonly FaqEntry[] = [
  {
    question: "How long does an application take?",
    answer:
      "Longer than a website and shorter than most people fear. The variable is scope, not speed: a single internal tool that replaces one spreadsheet is a small project, while a customer portal with payments, permissions and migrated history is a large one. You get a dated plan after the process-mapping step, broken into slices you can stop between.",
  },
  {
    question: "What does it cost?",
    answer:
      "Quoted per project after we have mapped the process, because that is the first point at which a number would be honest. Cost tracks the number of distinct screens, the integrations, and how messy the existing data is. If the scope does not fit your budget we will tell you which slice to build first rather than quietly cutting quality.",
  },
  {
    question: "Do we own the code?",
    answer:
      "Yes. The repository is yours, hosting and third-party accounts are in your name, and the documentation is written so another team could pick it up. There is no runtime licence and nothing about the build that requires you to keep working with us.",
  },
  {
    question: "We already use other software. Can it work with that?",
    answer:
      "Usually, and often that is the whole job. If your accounting, CRM, calendar or payment tools have an API, we integrate rather than replace, so people stop copying data between systems. Where a tool has no API we look at exports, webhooks or a scheduled sync, and we will tell you plainly if a clean integration is not possible.",
  },
  {
    question: "Can you move our existing data across?",
    answer:
      "Yes, and it is part of scope rather than an afterthought. We profile what you have, agree what maps where, run the migration into staging first so you can check it against reality, and keep the old source read-only until you are satisfied.",
  },
  {
    question: "Does it need to be a mobile app?",
    answer:
      "Often not. A well-built web application works on a phone, needs no app-store review, and updates for everyone the moment we deploy. A native app is worth it when you genuinely need offline use, hardware access or push notifications — and we will say so rather than sell you two builds.",
  },
  {
    question: "How do you handle security and access?",
    answer:
      "Every build ships with real authentication, roles modelled on your actual org, an audit trail of changes, encrypted transport, and secrets kept out of the codebase. Access is least-privilege by default, and we hand over an account inventory at launch so you know exactly who can reach what.",
  },
  {
    question: "What happens when we need changes later?",
    answer:
      "That is expected — software that gets used always changes. You can commission changes as discrete pieces of work, or keep a month-to-month arrangement covering monitoring, dependency updates and a rolling queue of improvements. Either way there is no long lock-in.",
  },
] as const;
