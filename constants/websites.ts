import type { FaqEntry } from "@/components/v2/faq";

/**
 * /websites route content.
 *
 * Everything here is either a real capability or a description of process.
 * There are deliberately no counts, percentages, revenue figures, client
 * names or timelines-as-promises: if a number is not verifiable it does not
 * belong in marketing copy. The `SPEC` block states targets and standards,
 * which are commitments about how we build rather than claims about results.
 */

export const WEBSITES_HERO = {
  label: "Websites",
  index: "01",
  heading: "We build websites that work.",
  lead: "Fast, accessible, search-visible websites — designed and engineered to do a job for your business, not just look good in a screenshot.",
  secondary: { label: "See what we build", href: "#what-we-build" },
} as const;

/** Hero spec panel. Standards and targets, stated as such. */
export const WEBSITES_SPEC: readonly { term: string; value: string }[] = [
  { term: "Framework", value: "Next.js + TypeScript" },
  { term: "Rendering", value: "Static / server-rendered" },
  { term: "Performance budget", value: "Target LCP < 2.5s, CLS < 0.1" },
  { term: "Accessibility", value: "WCAG 2.1 AA target" },
  { term: "Visibility", value: "SEO + AEO + GEO" },
  { term: "Handover", value: "Your repo, your accounts" },
] as const;

/** What "works" means, spelled out. No metrics — these are design commitments. */
export const WEBSITES_PRINCIPLES: readonly {
  label: string;
  title: string;
  body: string;
}[] = [
  {
    label: "Speed",
    title: "Fast on a bad connection",
    body: "Pages are static or server-rendered, images are sized and modern-format, and nothing heavy loads before it is needed. Speed is a build decision, not a plugin.",
  },
  {
    label: "Conversion",
    title: "One obvious next step",
    body: "Every page is built around a single action. Clear hierarchy, honest copy, forms that validate properly and actually deliver the enquiry to a human.",
  },
  {
    label: "Visibility",
    title: "Findable by people and by AI",
    body: "Semantic structure, clean metadata and structured data so search engines rank you and answer engines can quote you correctly.",
  },
  {
    label: "Ownership",
    title: "Yours to keep",
    body: "Code in your repository, domain and hosting in your accounts, no licence to renew with us. You can take the whole thing elsewhere any time.",
  },
] as const;

/** The 12 site types we build — grouped so the grid reads as an index. */
export const WEBSITE_BUILD_TYPES: readonly string[] = [
  "Business websites",
  "Company profiles",
  "Landing pages",
  "Portfolio websites",
  "Ecommerce websites",
  "Restaurant websites",
  "Real estate websites",
  "School websites",
  "Clinic websites",
  "Hotel websites",
  "SaaS websites",
  "Custom web applications",
] as const;

/** Scope of a standard build — what is in the box. */
export const WEBSITES_INCLUDED: readonly { title: string; items: readonly string[] }[] = [
  {
    title: "Design",
    items: [
      "Structure and page map",
      "Original visual design — no template",
      "Responsive layouts down to 320px",
      "Copy direction and editing",
    ],
  },
  {
    title: "Build",
    items: [
      "Hand-written Next.js and TypeScript",
      "CMS for the pages you need to edit",
      "Forms, email delivery and spam protection",
      "Integrations with the tools you already run",
    ],
  },
  {
    title: "Launch",
    items: [
      "Domain, hosting and SSL setup",
      "Analytics and Search Console",
      "Redirects from the old site",
      "Handover walkthrough and documentation",
    ],
  },
] as const;

/** Growth pillars — carried over verbatim in substance from the SEO offering. */
export const WEBSITES_GROWTH_PILLARS: readonly {
  index: string;
  title: string;
  expansion: string;
  body: string;
  points: readonly string[];
}[] = [
  {
    index: "01",
    title: "SEO",
    expansion: "Search Engine Optimization",
    body: "Technical foundations, content depth and authority — the work that keeps a page ranking once it gets there.",
    points: [
      "Technical, on-page and off-page",
      "Local, ecommerce and schema-led markup",
      "Internal linking and information architecture",
    ],
  },
  {
    index: "02",
    title: "AEO",
    expansion: "Answer Engine Optimization",
    body: "Structuring the site so assistants, voice search and featured snippets answer with your brand rather than a competitor's.",
    points: [
      "Question-shaped content assistants can quote",
      "FAQ, HowTo and Speakable schema",
      "Clean, parseable semantic HTML",
    ],
  },
  {
    index: "03",
    title: "GEO",
    expansion: "Generative Engine Optimization",
    body: "Making your site the source generative engines cite when they compose an answer about your category.",
    points: [
      "Citation-ready, factual content",
      "Entity and knowledge-graph alignment",
      "Consistent presence across sources AI reads",
    ],
  },
] as const;

export const WEBSITES_GROWTH_SERVICES: readonly string[] = [
  "Technical SEO",
  "On-page SEO",
  "Off-page SEO",
  "Local SEO",
  "Ecommerce SEO",
  "AEO optimisation",
  "GEO optimisation",
  "Core Web Vitals",
  "Performance tuning",
  "Schema markup",
  "Search Console setup",
  "Analytics integration",
] as const;

/** How a website project runs. Process, not promises. */
export const WEBSITES_PROCESS: readonly {
  index: string;
  title: string;
  body: string;
  meta: string;
}[] = [
  {
    index: "01",
    title: "Discover",
    body: "We work out what the site has to achieve, who it is for, and what currently gets in the way. You leave with a page map and a fixed scope.",
    meta: "Output — page map, scope, quote",
  },
  {
    index: "02",
    title: "Design",
    body: "Layouts for the pages that matter, designed at mobile and desktop widths together. You review real screens, not a mood board.",
    meta: "Output — designed key pages",
  },
  {
    index: "03",
    title: "Build",
    body: "Engineering in the open on a preview URL you can open at any point. Content, CMS, forms and integrations wired as we go.",
    meta: "Output — live preview build",
  },
  {
    index: "04",
    title: "Launch",
    body: "Performance and accessibility passes, redirects from the old URLs, analytics and Search Console, then the switch.",
    meta: "Output — live site, handover docs",
  },
  {
    index: "05",
    title: "Optimise",
    body: "After launch we watch real behaviour and Core Web Vitals, then improve the pages that are underperforming. Optional and month to month.",
    meta: "Optional — ongoing",
  },
] as const;

export const WEBSITES_FAQ: readonly FaqEntry[] = [
  {
    question: "How long does a website take?",
    answer:
      "It depends far more on content than on code. A focused marketing site moves quickly once copy, imagery and brand decisions are settled; a large site with many templates, or one waiting on content, takes longer. We give you a dated timeline at the end of the discovery step, before you commit — not before we understand the scope.",
  },
  {
    question: "What does it cost?",
    answer:
      "Every project is quoted after a scoping call, because price tracks the number of templates, the integrations involved, and whether content and photography already exist. You get one fixed figure in writing before any work starts, and we will tell you if your budget does not fit the brief.",
  },
  {
    question: "Do I own the website?",
    answer:
      "Yes, completely. Code lives in a repository you own, and the domain, hosting, analytics and CMS accounts are in your name. There is no proprietary builder to stay subscribed to and nothing stopping you moving the site to another team.",
  },
  {
    question: "Can I edit the content myself?",
    answer:
      "Yes, where it makes sense. Pages you will genuinely change — blog posts, services, team, pricing, menus, listings — go into a CMS with a plain editing interface. Pages that never change stay in code, which keeps the site faster and gives you less to break.",
  },
  {
    question: "Do you build on WordPress?",
    answer:
      "Not by default. We build with Next.js and TypeScript, and pair it with a headless CMS when editing is needed, because it is faster, more secure and has no plugin stack to maintain. If you have a firm reason to stay on WordPress we will tell you honestly whether we are the right team for that.",
  },
  {
    question: "Can you redesign an existing site?",
    answer:
      "Yes, and it is a common starting point. We audit what already ranks and converts, keep the URLs and content that earn traffic, redirect what has moved, and rebuild the rest. The aim is a redesign that does not cost you the search visibility you already have.",
  },
  {
    question: "Do you handle SEO as well as the build?",
    answer:
      "The technical and structural side is part of every build: semantic markup, metadata, structured data, performance and internal linking. Ongoing work — content, authority building, local and ecommerce SEO, AEO and GEO — is a separate engagement you can add once the site is live.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You get a documented handover and the site keeps running without us. If you want continued involvement we offer month-to-month support covering monitoring, small changes, dependency updates and Core Web Vitals, with no long lock-in.",
  },
] as const;
