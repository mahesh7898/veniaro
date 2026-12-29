import type { AccentKey } from "@/constants/site";

/* ---------------------------------------------------------------------
   All marketing copy lives here (original Veniaro content), so sections
   stay presentational and easy to localize or move to a CMS later.
   --------------------------------------------------------------------- */

export const HERO = {
  eyebrow: "Digital product studio",
  title: "Websites, apps",
  highlight: "AI automation.",
  body: "We build websites and mobile apps, then connect them to AI agents that make sales calls, qualify leads and support customers.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "Explore services", href: "#products" },
} as const;

export const PROOF = {
  eyebrow: "Trusted by teams building the next thing",
  logos: ["Northbeam", "Cvale", "Lumen Health", "Orbit Pay", "Field & Co."],
} as const;

export interface Pillar {
  index: string;
  accent: AccentKey;
  title: string;
  body: string;
  points: string[];
}

export const PILLARS_SECTION = {
  eyebrow: "Services",
  title: "Three disciplines. One studio.",
  cta: { label: "Start a project", href: "#contact" },
} as const;

export const PILLARS: Pillar[] = [
  {
    index: "01",
    accent: "violet",
    title: "Strategy & Design",
    body:
      "Positioning, product architecture, and interface design that turns a rough idea into a decisive, testable direction.",
    points: ["Product & brand strategy", "UX architecture", "High-fidelity UI systems"],
  },
  {
    index: "02",
    accent: "blue",
    title: "Engineering",
    body:
      "Production front-ends and resilient back-ends. Type-safe, accessible, and fast, built to be handed off or scaled by your team.",
    points: ["Next.js & React", "APIs & infrastructure", "Design-system engineering"],
  },
  {
    index: "03",
    accent: "indigo",
    title: "AI & Automation",
    body:
      "Practical AI woven into real workflows. Assistants, retrieval, and automation that ship to production and earn their keep.",
    points: ["LLM applications & RAG", "Workflow automation", "Evaluation & guardrails"],
  },
];

export interface CaseStudy {
  accent: AccentKey;
  name: string;
  summary: string;
  stack: string[];
  client: string;
  role: string;
  href: string;
}

export const WORK_SECTION = {
  eyebrow: "Selected work",
  title: "We build products that feel inevitable, then scale them.",
} as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    accent: "violet",
    name: "Orbit Pay",
    summary:
      "A consumer payments app rebuilt around a single, calm money-movement flow, from onboarding to instant transfers.",
    stack: ["Next.js", "React Native", "Stripe", "Postgres"],
    client: "Orbit Pay",
    role: "Design + Engineering",
    href: "#contact",
  },
  {
    accent: "blue",
    name: "Lumen Health",
    summary:
      "An AI intake assistant that triages patient messages and drafts clinician-ready summaries with human review.",
    stack: ["Next.js", "LLM + RAG", "FastAPI", "MongoDB"],
    client: "Lumen Health",
    role: "AI product + Platform",
    href: "#contact",
  },
];

export interface Testimonial {
  quote: string;
  reply: string;
  name: string;
  title: string;
  accent: AccentKey;
}

export const TESTIMONIALS_SECTION = {
  eyebrow: "Testimonials",
  title: "Reputation is the whole business.",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Veniaro shipped in six weeks what our last agency couldn't in six months. The craft is real.",
    reply: "That means a lot. Thank you.",
    name: "Amara Osei",
    title: "Founder, Orbit Pay",
    accent: "violet",
  },
  {
    quote:
      "Attention to detail on another level. Every interaction feels considered. Truly great work.",
    reply: "With pleasure. Onward.",
    name: "Daniel Roth",
    title: "VP Product, Lumen Health",
    accent: "blue",
  },
  {
    quote:
      "They think like product owners, not vendors. It changed how our team ships.",
    reply: "Always. Let's keep going.",
    name: "Priya Nair",
    title: "CEO, Northbeam",
    accent: "indigo",
  },
];

export interface Insight {
  kind: "feature" | "default";
  eyebrow?: string;
  title: string;
  body: string;
  points?: string[];
  cta: { label: string; href: string };
}

export const INSIGHTS_SECTION = {
  eyebrow: "Insights",
  title: "The craft is moving fast. Here's how we keep our edge sharp.",
} as const;

export const INSIGHTS: Insight[] = [
  {
    kind: "feature",
    eyebrow: "Playbook",
    title: "The Veniaro Field Guide",
    body:
      "How we scope, design, and ship premium products in weeks. Our working principles, in the open.",
    points: ["Discovery in days", "Design-to-code loop", "Shipping standards"],
    cta: { label: "Read the guide", href: "#contact" },
  },
  {
    kind: "default",
    title: "Choosing your stack",
    body:
      "A pragmatic comparison of the tools we reach for, and the ones we don't, for modern product teams.",
    points: ["When to use RSC", "State without regret", "AI that ships"],
    cta: { label: "Compare stacks", href: "#compare" },
  },
  {
    kind: "default",
    eyebrow: "Deep dive",
    title: "Cost of quality",
    body:
      "We document what we learn about performance, accessibility, and motion, and share the numbers.",
    cta: { label: "Read the blog", href: "#contact" },
  },
];

export interface Capability {
  icon: string;
  title: string;
  body: string;
  points: string[];
}

export const CAPABILITIES_SECTION = {
  eyebrow: "Capabilities",
  title: "Senior craft across the product surface.",
  cta: { label: "View more", href: "#contact" },
} as const;

export const CAPABILITIES: Capability[] = [
  {
    icon: "PenTool",
    title: "Design systems",
    body: "Token-driven UI systems that stay consistent as teams and products grow.",
    points: ["Design tokens", "Component libraries", "Accessible by default"],
  },
  {
    icon: "Code2",
    title: "Product engineering",
    body: "Type-safe front-ends and reliable services, built to Lighthouse-95 standards.",
    points: ["Next.js & React", "Edge & serverless", "Performance budgets"],
  },
  {
    icon: "Sparkles",
    title: "Applied AI",
    body: "Assistants and automation that plug into your data and real workflows.",
    points: ["LLM apps & RAG", "Evals & guardrails", "Human-in-the-loop"],
  },
];

export interface Industry {
  icon: string;
  title: string;
  tag: string;
  body: string;
}

export const INDUSTRIES_SECTION = {
  eyebrow: "Industries",
  title: "Product intelligence, tuned to your domain.",
} as const;

export const INDUSTRIES: Industry[] = [
  {
    icon: "Landmark",
    title: "Fintech",
    tag: "Trust & clarity",
    body: "Payments, wallets, and dashboards where clarity and compliance are the product.",
  },
  {
    icon: "HeartPulse",
    title: "Health",
    tag: "Care workflows",
    body: "Patient-facing and clinician tools with review, safety, and privacy built in.",
  },
  {
    icon: "ShoppingBag",
    title: "Commerce",
    tag: "Conversion",
    body: "Storefronts and internal tools tuned for speed, merchandising, and scale.",
  },
];

export interface Comparison {
  accent: AccentKey;
  left: string;
  right: string;
  title: string;
  body: string;
  href: string;
}

export const COMPARE_SECTION = {
  eyebrow: "How we compare",
  title: "Studio craft vs. the usual trade-offs. Decide with clarity.",
  cta: { label: "View more", href: "#contact" },
} as const;

export const COMPARISONS: Comparison[] = [
  {
    accent: "blue",
    left: "Studio",
    right: "Agency",
    title: "Veniaro vs. Agencies",
    body: "Senior-only teams and direct access, with no account-manager telephone game.",
    href: "#contact",
  },
  {
    accent: "violet",
    left: "Studio",
    right: "In-house",
    title: "Veniaro vs. Hiring",
    body: "Ship in weeks without the multi-month cost and risk of a full build-out.",
    href: "#contact",
  },
  {
    accent: "indigo",
    left: "Studio",
    right: "Freelance",
    title: "Veniaro vs. Freelance",
    body: "One accountable team across design, engineering, and AI, not a patchwork.",
    href: "#contact",
  },
];

export const SCHEDULE_SECTION = {
  eyebrow: "Scheduling",
  title: "Let's build the next thing.",
  body: "Book a 30-minute intro. We'll talk scope, timeline, and whether we're the right fit.",
  calUrl: "https://cal.com/veniaro/intro",
} as const;

export const CONTACT_SECTION = {
  eyebrow: "Contact",
  title: "Have a project? Get in touch.",
} as const;

export interface Faq {
  question: string;
  answer: string;
}

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  title: "Frequently asked questions",
} as const;

export const FAQS: Faq[] = [
  {
    question: "What does Veniaro do?",
    answer:
      "We design and develop websites and mobile apps. We also build WhatsApp and voice agents, automate business workflows and run marketing campaigns.",
  },
  {
    question: "Can you build an app for both iOS and Android?",
    answer:
      "Yes. We start with a prototype of the most important task, such as booking a visit or placing an order. We then build and test the app on both platforms and help you submit it to the App Store and Google Play.",
  },
  {
    question: "Should I start with a website or an app?",
    answer:
      "A website works well when people need to find you, compare options or make a first purchase. An app makes sense when customers come back often, need reminders or want to manage orders and bookings on the go.",
  },
  {
    question: "How do you estimate a project?",
    answer:
      "Share who will use it, what they need to do and which tools you already use. We use that information to outline the first release and estimate the cost and timeline. A rough idea is enough to start.",
  },
  {
    question: "How fast can we go live?",
    answer:
      "Most automations go live within a few weeks. For websites and apps, timing depends on the number of screens, integrations and testing needs. Mobile releases also depend on store review.",
  },
  {
    question: "Can an AI voice agent make outbound sales calls?",
    answer:
      "Yes. For example, when someone requests a quote on your website, your agent can call them, ask about their needs and book a demo. It can save the answers in your CRM or connect the buyer to a sales rep during the call.",
  },
  {
    question: "Will the AI sound robotic to my customers?",
    answer:
      "No. Our WhatsApp and voice agents use natural, human-like language, understand context, reply instantly, and hand off to a real person the moment a conversation needs one.",
  },
  {
    question: "Does it integrate with my existing tools?",
    answer:
      "Yes. We connect to your CRM, calendars, Google Sheets, payment tools, and databases so leads, bookings, and updates flow into the systems you already use.",
  },
  {
    question: "Can it handle more than one language?",
    answer:
      "Yes. Every product across chat, voice, and marketing can operate multilingually so you can serve customers in the language they prefer.",
  },
  {
    question: "Do you support everything after launch?",
    answer:
      "Yes. We operate, monitor, and improve your automations over time, with guardrails and human-in-the-loop review where it matters. You get results without managing another tool.",
  },
];

/* ---------------------------------------------------------------------
   AI Solutions
   --------------------------------------------------------------------- */
export interface AiSolution {
  icon: string;
  title: string;
  body: string;
  tag: string;
  accent: AccentKey;
  featured?: boolean;
}

export const AI_SOLUTIONS_SECTION = {
  eyebrow: "AI Solutions",
  title: "AI that ships to production, not to a slide.",
  body: "We design, evaluate, and operate AI systems that plug into your data and real workflows, with humans in the loop where it matters.",
} as const;

export const AI_SOLUTIONS: AiSolution[] = [
  {
    icon: "bot",
    title: "Conversational agents",
    body: "Assistants and copilots grounded in your knowledge, with tools, memory, and safe actions.",
    tag: "Agents",
    accent: "violet",
    featured: true,
  },
  {
    icon: "search",
    title: "Retrieval (RAG)",
    body: "Hybrid retrieval over your documents and databases. Accurate, cited, and fast.",
    tag: "Retrieval",
    accent: "blue",
  },
  {
    icon: "workflow",
    title: "Workflow automation",
    body: "LLM pipelines that triage, draft, classify, and route work end to end.",
    tag: "Automation",
    accent: "indigo",
  },
  {
    icon: "shield",
    title: "Evals & guardrails",
    body: "Offline + online evaluation, red-teaming, and policy guardrails you can trust.",
    tag: "Safety",
    accent: "cyan",
  },
];

/* ---------------------------------------------------------------------
   Products
   --------------------------------------------------------------------- */
export interface Product {
  name: string;
  tag: string;
  body: string;
  status: string;
  accent: AccentKey;
  href: string;
}

export const PRODUCTS_SECTION = {
  eyebrow: "Products",
  title: "Tools we built for ourselves, now yours to run.",
  cta: { label: "Request access", href: "#contact" },
} as const;

export const PRODUCTS: Product[] = [
  {
    name: "Atlas",
    tag: "Knowledge",
    body: "An AI knowledge base that turns scattered docs into a cited, searchable brain for your team.",
    status: "Live",
    accent: "violet",
    href: "#contact",
  },
  {
    name: "Loop",
    tag: "Evaluation",
    body: "An eval harness for LLM apps with datasets, graders, and regressions caught before release.",
    status: "Beta",
    accent: "blue",
    href: "#contact",
  },
  {
    name: "Signal",
    tag: "Analytics",
    body: "Product analytics tuned for AI features: cost, latency, and quality on one dashboard.",
    status: "Early access",
    accent: "indigo",
    href: "#contact",
  },
];

/* ---------------------------------------------------------------------
   How We Work — process
   --------------------------------------------------------------------- */
export interface ProcessStep {
  step: string;
  title: string;
  body: string;
}

export const PROCESS_SECTION = {
  eyebrow: "How we work",
  title: "A tight loop from idea to shipped, every week.",
} as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    body: "Days, not weeks. We pin down the problem, users, and the one metric that matters.",
  },
  {
    step: "02",
    title: "Design",
    body: "High-fidelity, token-driven UI and system architecture you can react to immediately.",
  },
  {
    step: "03",
    title: "Build",
    body: "Production code in tight design-to-code loops. Type-safe, accessible, and fast.",
  },
  {
    step: "04",
    title: "Ship & scale",
    body: "We launch, measure, and iterate, or hand off a system your team fully owns.",
  },
];

/* ---------------------------------------------------------------------
   AI Automation Process — pipeline
   --------------------------------------------------------------------- */
export interface AutomationStage {
  icon: string;
  title: string;
  body: string;
}

export const AUTOMATION_SECTION = {
  eyebrow: "AI Automation Process",
  title: "How an automation goes from data to dependable action.",
  body: "Every Veniaro automation runs the same evaluated pipeline, observable at each hop, with a human checkpoint before anything ships.",
} as const;

export const AUTOMATION_STAGES: AutomationStage[] = [
  { icon: "database", title: "Ingest", body: "Connect sources and normalize your data." },
  { icon: "search", title: "Retrieve", body: "Hybrid search surfaces the right context." },
  { icon: "brain", title: "Reason", body: "The model plans, drafts, and decides." },
  { icon: "zap", title: "Act", body: "Tools execute against real systems, safely." },
  { icon: "gauge", title: "Evaluate", body: "Graders score every run; regressions block." },
];

/* ---------------------------------------------------------------------
   Why Veniaro
   --------------------------------------------------------------------- */
export interface WhyPoint {
  icon: string;
  title: string;
  body: string;
}

export const WHY_SECTION = {
  eyebrow: "Why Veniaro",
  title: "One team from design to launch.",
  body: "We build your website or app, connect it to the tools you already use and support your team after launch.",
  cta: { label: "Book a consultation", href: "#contact" },
} as const;

export const WHY_POINTS: WhyPoint[] = [
  { icon: "zap", title: "Live in weeks", body: "Start with a single workflow and measure how much time it saves." },
  { icon: "gauge", title: "Works 24/7", body: "Your AI answers, books, and follows up around the clock, with no shifts and no missed leads." },
  { icon: "languages", title: "Multilingual", body: "Serve customers in their language across chat, voice, and campaigns." },
  { icon: "layers", title: "Integrates with your stack", body: "Keep your CRM, calendars, spreadsheets and payments in sync." },
  { icon: "shield", title: "Human-in-the-loop", body: "Guardrails and clean hand-off to your team the moment it matters." },
  { icon: "trending", title: "Built to scale", body: "From one workflow to your whole operation, on infrastructure that holds up." },
];

/* ---------------------------------------------------------------------
   Technology Stack
   --------------------------------------------------------------------- */
export interface TechGroup {
  label: string;
  accent: AccentKey;
  items: string[];
}

export const TECH_SECTION = {
  eyebrow: "Technology Stack",
  title: "A modern, boring-where-it-counts toolchain.",
} as const;

export const TECH_GROUPS: TechGroup[] = [
  {
    label: "Frontend",
    accent: "violet",
    items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend",
    accent: "blue",
    items: ["Node.js", "FastAPI", "Postgres", "Prisma", "Edge Functions"],
  },
  {
    label: "AI & Data",
    accent: "indigo",
    items: ["LLMs", "RAG", "Vector DBs", "LangGraph", "Evals"],
  },
  {
    label: "Infra",
    accent: "cyan",
    items: ["Vercel", "AWS", "Cloudflare", "Docker", "GitHub Actions"],
  },
];

/* ---------------------------------------------------------------------
   Pricing CTA
   --------------------------------------------------------------------- */
export interface PricingTier {
  name: string;
  price: string;
  cadence: string;
  body: string;
  features: string[];
  featured?: boolean;
  cta: { label: string; href: string };
}

export const PRICING_SECTION = {
  eyebrow: "Pricing",
  title: "Engagements that fit your stage.",
  body: "Fixed-scope sprints or an embedded partnership. Transparent, senior, and outcome-driven.",
} as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Sprint",
    price: "$12k",
    cadence: "/ 2 weeks",
    body: "A focused burst to design or prototype a single product surface.",
    features: ["Discovery + strategy", "High-fidelity design", "Clickable prototype"],
    cta: { label: "Book a sprint", href: "#contact" },
  },
  {
    name: "Product",
    price: "$32k",
    cadence: "/ month",
    body: "An embedded senior team designing and shipping to production.",
    features: ["Design + engineering", "Applied AI features", "Weekly releases", "Perf & a11y budgets"],
    featured: true,
    cta: { label: "Start building", href: "#contact" },
  },
  {
    name: "Partner",
    price: "Custom",
    cadence: "",
    body: "Ongoing partnership for scale, platform work, and AI systems.",
    features: ["Dedicated squad", "Roadmap ownership", "SLA & support", "Design system"],
    cta: { label: "Talk to us", href: "#contact" },
  },
];

export const PRICING_CTA = {
  title: "Let's build the next thing.",
  body: "Book a 30-minute intro. We'll talk scope, timeline, and whether we're the right fit.",
  primary: { label: "Book a call", href: "#contact" },
  secondary: { label: "See the work", href: "#work" },
} as const;

/* Website development */
export const WEBSITE_SECTION = {
  eyebrow: "Website Development",
  title: "Give visitors a clear path to purchase.",
  body: "From a local clinic to an online store, we design each page around what visitors need to do next, whether that’s booking a visit, requesting a quote or checking out.",
  primaryCta: "Plan my website",
  secondaryCta: { label: "Explore mobile apps", href: "#apps" },
} as const;

export const WEBSITE_TYPES: string[] = [
  "Business Websites",
  "Company Profiles",
  "Landing Pages",
  "Portfolio Websites",
  "Ecommerce Websites",
  "Restaurant Websites",
  "Real Estate Websites",
  "School Websites",
  "Clinic Websites",
  "Hotel Websites",
  "SaaS Websites",
  "Custom Web Applications",
];

/* ---------------------------------------------------------------------
   Website Growth & Visibility — SEO / AEO / GEO
   Phase 6 addition. Premium service cards + 12 growth services grid.
   --------------------------------------------------------------------- */
export const WEBSITE_GROWTH_SECTION = {
  title: "Search visibility and growth services",
  body: "Help customers discover your business through search engines and AI assistants. We can also track which searches turn into enquiries or sales.",
} as const;

export interface GrowthPillar {
  title: string;
  body: string;
  points: string[];
  icon: string;
}

export const WEBSITE_GROWTH_PILLARS: GrowthPillar[] = [
  {
    title: "SEO",
    icon: "search",
    body: "Search engine optimization helps people find your pages when they search for a product or service.",
    points: [
      "Technical, on-page, and off-page SEO",
      "Local, ecommerce, and schema-led markup",
      "Authority building that earns links",
    ],
  },
  {
    title: "AEO",
    icon: "bot",
    body: "Answer engine optimization makes it easier for search engines to show clear answers from your site.",
    points: [
      "Question-shaped content that assistants quote",
      "FAQ, HowTo, and Speakable schema",
      "Optimized for ChatGPT, Perplexity, and Gemini",
    ],
  },
  {
    title: "GEO",
    icon: "sparkles",
    body: "Generative engine optimization helps AI assistants understand and cite your business information.",
    points: [
      "Authoritative, citation-ready content",
      "Entity and knowledge-graph alignment",
      "Mentions across trusted sources AI reads",
    ],
  },
];

export const WEBSITE_GROWTH_SERVICES: string[] = [
  "Technical SEO",
  "On-Page SEO",
  "Off-Page SEO",
  "Local SEO",
  "Ecommerce SEO",
  "AEO Optimization",
  "GEO Optimization",
  "Core Web Vitals Optimization",
  "Performance Optimization",
  "Schema Markup",
  "Google Search Console Setup",
  "Google Analytics Integration",
];

/* ---------------------------------------------------------------------
   2 — AI WhatsApp Automation
   --------------------------------------------------------------------- */
export interface ChatMessage {
  from: "them" | "bot";
  text: string;
}

export const WHATSAPP_SECTION = {
  eyebrow: "AI WhatsApp Automation",
  title: "Turn WhatsApp into your smartest employee.",
  body: "An AI agent that replies in seconds, qualifies leads, books appointments, and hands off to your team, right inside the app your customers already use.",
  primaryCta: "Discuss WhatsApp AI",
  secondaryCta: { label: "Explore voice AI", href: "#voice" },
} as const;

export const WHATSAPP_CHAT: ChatMessage[] = [
  { from: "them", text: "Hi! Do you have a table for 4 tonight?" },
  { from: "bot", text: "Hi 👋 Yes! I can book 7:00 or 8:30 PM. Which suits you?" },
  { from: "them", text: "8:30 works." },
  { from: "bot", text: "Booked for 4 at 8:30 PM ✅ Can I get a name for the reservation?" },
  { from: "them", text: "Priya" },
  { from: "bot", text: "All set, Priya! I'll text a reminder at 7:30. See you tonight 🎉" },
];

export const WHATSAPP_FLOW: string[] = [
  "Answer a customer’s question",
  "Collect details and check availability",
  "Book the appointment and send a reminder",
  "Bring in your team when needed",
];

export const WHATSAPP_FEATURES: string[] = [
  "24/7 replies",
  "Lead qualification",
  "Appointment booking",
  "Catalog sharing",
  "Broadcast campaigns",
  "Payment reminders",
  "Order updates",
  "Customer support",
  "CRM integration",
  "Multilingual support",
];

/* ---------------------------------------------------------------------
   3 — AI Voice Calling
   --------------------------------------------------------------------- */
export const VOICE_SECTION = {
  eyebrow: "AI Voice Calling",
  title: "AI voice agents for sales and support.",
  body: "Make outbound calls and answer incoming enquiries around the clock. Your agents can update your CRM and transfer calls to your team when needed.",
  cta: "Discuss voice AI",
} as const;

export const VOICE_AGENTS = [
  {
    icon: "trending",
    name: "Outbound sales calls",
    body: "Call people who requested a quote, answer product questions and book a demo.",
  },
  {
    icon: "userCheck",
    name: "Lead qualification",
    body: "Ask about budget and timing, then connect interested buyers with the right sales rep.",
  },
  {
    icon: "lifeBuoy",
    name: "Customer support",
    body: "Check order status, guide callers through common issues and pass complex requests to your team.",
  },
  {
    icon: "repeat",
    name: "Follow-ups and surveys",
    body: "Follow up on proposals, remind customers about renewals or collect feedback after a purchase.",
  },
  {
    icon: "calendar",
    name: "Reception and bookings",
    body: "Answer front desk calls, schedule clinic visits, reserve tables or arrange property viewings.",
  },
] as const;

// Start times in seconds in the recorded Veniaro voice demo.
export const VOICE_CHAPTERS = [
  {
    start: 0,
    label: "Meet the voice",
    text: "Hello, and welcome to Veniaro. You’re listening to one of our human-like AI voices, designed to deliver natural conversations that customers can trust. We offer more than one hundred realistic AI voices, helping businesses communicate seamlessly with customers around the world.",
  },
  {
    start: 15.5,
    label: "Inbound calls and support",
    text: "Our AI voice agents can answer incoming calls 24 hours a day, qualify leads, book appointments, provide instant customer support,",
  },
  {
    start: 22.5,
    label: "Sales calls and follow-ups",
    text: "make outbound sales and follow-up calls, send reminders, and intelligently transfer conversations to your team whenever needed.",
  },
  {
    start: 29.2,
    label: "WhatsApp automation",
    text: "At Veniaro, we don’t just build AI voice agents. We create complete AI voice automation solutions, including WhatsApp automation solutions.",
  },
] as const;

export const VOICE_FEATURES: string[] = [
  "100+ AI voices",
  "Custom voice cloning",
  "Tone and emotion control",
  "Multilingual support",
  "Mid-call language switching",
  "Interruption handling",
  "Low-latency responses",
  "Real-time voice generation",
  "Voice broadcasts",
  "CRM integration",
  "Call analytics",
  "24/7 availability",
];

/* ---------------------------------------------------------------------
   4 — AI Business Automation
   --------------------------------------------------------------------- */
export interface FlowNode {
  icon: string;
  title: string;
  body: string;
}

export interface AutomationSolution {
  icon: string;
  title: string;
}

export const BIZ_SECTION = {
  eyebrow: "AI Business Automation",
  title: "Automate repetitive work across your business.",
  body: "When a new lead comes in, automatically update your CRM, alert the right person and schedule a follow-up.",
} as const;

export const BIZ_FLOW: FlowNode[] = [
  { icon: "zap", title: "Trigger", body: "A new lead, order, invoice, or message fires the workflow." },
  { icon: "brain", title: "AI Engine", body: "The model reads context, decides, and drafts the next action." },
  { icon: "check", title: "Action", body: "Records update, messages send, and tasks route automatically." },
];

export const BIZ_SOLUTIONS: AutomationSolution[] = [
  { icon: "users", title: "CRM Automation" },
  { icon: "receipt", title: "Invoice Automation" },
  { icon: "split", title: "Lead Distribution" },
  { icon: "mail", title: "Email Automation" },
  { icon: "boxes", title: "Inventory Automation" },
  { icon: "userCog", title: "HR Automation" },
  { icon: "listChecks", title: "Task Automation" },
  { icon: "sheet", title: "Google Sheets Automation" },
  { icon: "bot", title: "Internal AI Assistant" },
  { icon: "fileText", title: "Document Processing" },
  { icon: "workflow", title: "Workflow Automation" },
  { icon: "calendar", title: "Calendar Automation" },
  { icon: "plug", title: "API Integrations" },
  { icon: "database", title: "Database Automation" },
  { icon: "barChart", title: "Reporting Automation" },
];

/* ---------------------------------------------------------------------
   5 — AI Marketing
   --------------------------------------------------------------------- */
export const MARKETING_SECTION = {
  eyebrow: "AI Marketing",
  title: "AI-powered content and ads that grow your business.",
  body: "We create short videos, write ad copy and run paid campaigns on Google and Meta. Watch a few sample ads below.",
  cta: "Plan a campaign",
} as const;

export const MARKETING_SERVICES: string[] = [
  "AI Influencers",
  "AI UGC Ads",
  "AI Product Reels",
  "AI Video Ads",
  "AI Social Media Management",
  "Meta Ads",
  "Google Ads",
  "AI Ad Creatives",
  "AI Copywriting",
  "Campaign Optimization",
  "Landing Page Optimization",
  "Performance Analytics",
];

/* ---------------------------------------------------------------------
   App Development
   --------------------------------------------------------------------- */
export const APP_SECTION = {
  eyebrow: "App Development",
  title: "Custom apps for iOS and Android.",
  body: "Give customers a faster way to book, order or manage their account. We design the screens, connect your systems and help you launch on both stores.",
  features: [
    { icon: "layers", title: "Design and prototyping", body: "Try the key screens and refine the experience before development starts." },
    { icon: "plug", title: "Development and integrations", body: "Connect sign-in, payments, push notifications and your existing business tools." },
    { icon: "rocket", title: "Testing and launch", body: "Test on real devices, prepare App Store and Google Play submissions, and plan updates." },
  ],
  cta: "Plan my app",
} as const;

/* ---------------------------------------------------------------------
   Consultation CTA band
   --------------------------------------------------------------------- */
export const CONSULTATION_CTA = {
  title: "What would you like to build?",
  body: "Tell us about your project. In a free consultation, we’ll help you decide what to build first.",
  primary: { label: "Book a consultation", href: "#contact" },
  secondary: { label: "Explore services", href: "#products" },
} as const;
