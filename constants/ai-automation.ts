import type { FaqEntry } from "@/components/v2/faq";
import type { FlowStep } from "@/components/v2/flow-diagram";

/**
 * /ai-automation route content.
 *
 * Rewritten from the legacy single-page copy with every unverifiable number
 * removed — the old site claimed "200+ Premium AI Voices", "100+ Languages"
 * and "6+ AI Solutions", none of which we can substantiate. What remains
 * describes capability and method, which is checkable, and the `example`
 * fields are written as illustrations of how a workflow runs rather than as
 * client case studies.
 *
 * The lead-scraper entry carries a compliance note on purpose: the honest
 * version of that service has limits, and stating them is more persuasive
 * than pretending it does not.
 */

export const AI_HERO = {
  label: "AI Automation",
  index: "01",
  heading: "Make your business run with less manual work.",
  lead: "AI agents and automated workflows that answer, qualify, book, file and follow up — wired into the tools you already run, with a person kept in the loop wherever a mistake would cost you.",
  secondary: { label: "See the six systems", href: "#systems" },
} as const;

/**
 * Hero panel. A qualification test rather than a feature list: automation is
 * worth it when all five are true, and saying so filters out the work that
 * should not be automated at all.
 */
export const AI_CANDIDATES = {
  title: "Worth automating when",
  items: [
    "It happens often — daily, not quarterly",
    "The rules can be written down",
    "The data already lives in a system",
    "A mistake is expensive or embarrassing",
    "Nobody enjoys doing it",
  ],
} as const;

/** The shape of every automation we build, as an interactive chain. */
export const AI_ANATOMY: readonly FlowStep[] = [
  {
    id: "trigger",
    label: "Trigger",
    kicker: "Something happens",
    body: "A message arrives, a form is submitted, an invoice lands, a deal changes stage, or a schedule fires. The workflow starts from a real event in a system you already use — not from someone remembering to run it.",
  },
  {
    id: "context",
    label: "Context",
    kicker: "It gathers what it needs",
    body: "The workflow pulls the surrounding facts — the customer's history, the price list, the calendar, the stock level, your own documents — so the decision is made with the same information a person would have had.",
  },
  {
    id: "decide",
    label: "Decide",
    kicker: "A model applies your rules",
    body: "The language model classifies, extracts or drafts within limits you set. Where the answer must be exact — a price, a date, an account balance — it reads it from your system rather than generating it.",
  },
  {
    id: "act",
    label: "Act",
    kicker: "Something changes",
    body: "A reply is sent, a record is written, an appointment is booked, a document is filed, a task is assigned. Actions that spend money or contact a customer for the first time can be held for approval.",
  },
  {
    id: "escalate",
    label: "Hand off",
    kicker: "A person takes over",
    body: "Anything the workflow is not confident about, or that you have marked as human-only, goes to a named person with the full thread attached. Escalation is a designed path, not a failure state.",
  },
  {
    id: "record",
    label: "Record",
    kicker: "It leaves a trail",
    body: "Every run stores its input, its decision and its output. That is what makes the automation auditable when a number is questioned, and improvable when the answer was wrong.",
  },
] as const;

/**
 * The six systems. `example` is an illustration of the workflow running, not a
 * client story — no business is named because none has been named to us.
 */
export interface AiSystem {
  id: string;
  index: string;
  name: string;
  summary: string;
  /** The situation this exists to fix, in the reader's own terms. */
  problem: string;
  how: readonly string[];
  automates: readonly string[];
  example: string;
  /** Constraint or honesty note. Rendered as a footnote inside the block. */
  note?: string;
}

export const AI_SYSTEMS: readonly AiSystem[] = [
  {
    id: "whatsapp-agent",
    index: "01",
    name: "AI WhatsApp Agent",
    summary: "An agent on your business number that answers, qualifies and books.",
    problem:
      "Enquiries arrive on WhatsApp at every hour and sit unread until somebody opens the app. By the time the reply goes out, the person has already messaged two competitors.",
    how: [
      "A message arrives on your WhatsApp Business number",
      "The agent reads it against your services, prices, calendar and past thread",
      "It answers, qualifies, or books — asking only for what it still needs",
      "Anything outside its remit goes to a person with the conversation attached",
    ],
    automates: [
      "First reply",
      "Lead qualification",
      "Appointment booking",
      "Catalogue and price questions",
      "Order and delivery updates",
      "Payment reminders",
      "Follow-up nudges",
      "CRM record creation",
    ],
    example:
      "Someone asks a clinic for a check-up at eleven at night. The agent offers the two slots that are genuinely free, books one, writes the patient into the CRM, and sends a reminder on the morning of the appointment. Nobody on the team touched it.",
    note: "Built on the official WhatsApp Business API, so your number is not exposed to the policy risk that unofficial libraries carry.",
  },
  {
    id: "voice-agents",
    index: "02",
    name: "AI Voice Agents",
    summary: "Phone cover that answers on the first ring, in or out of hours.",
    problem:
      "Calls go to voicemail, and voicemail is where enquiries go to die. Staffing the phone properly costs more than the calls are worth, and it still rings at eight in the evening.",
    how: [
      "The agent picks up — or dials out — on a number you own",
      "It holds a normal spoken conversation, handling interruptions",
      "It books, qualifies or answers from your live calendar and records",
      "It transfers to a person, or takes a message, when that is the right move",
    ],
    automates: [
      "Inbound call answering",
      "Booking and rescheduling",
      "Lead qualification",
      "Outbound follow-up",
      "Reminder calls",
      "Call summaries into your CRM",
    ],
    example:
      "A caller asks to move Thursday's appointment. The agent finds the next two openings, moves the booking, confirms by text, and leaves a written summary of the call in the CRM before the caller has hung up.",
    note: "Voices are licensed from speech providers. We will not clone a real person's voice without their written consent.",
  },
  {
    id: "workflow-automation",
    index: "03",
    name: "Business Workflow Automation",
    summary: "The copying between systems, done by software instead of people.",
    problem:
      "The same information gets retyped from quote to CRM to invoice to spreadsheet. Every copy is a chance to be wrong, and the person doing it was hired to do something else.",
    how: [
      "We map the workflow as it actually runs, including the exceptions",
      "An event in one system triggers the run",
      "The model reads, extracts or classifies what is unstructured",
      "Records update, documents generate, and the right person is notified",
    ],
    automates: [
      "CRM updates and lead routing",
      "Quote and invoice generation",
      "Invoice chasing",
      "Document and PDF processing",
      "Inbox triage",
      "Onboarding checklists",
      "Approval routing",
      "Scheduled reports",
    ],
    example:
      "A supplier invoice arrives as a PDF. The workflow extracts the lines, matches them to the purchase order, flags the one price that does not agree, and queues the rest for approval — so the only human decision left is the exception.",
  },
  {
    id: "lead-scraper",
    index: "04",
    name: "Lead Scraper Automation",
    summary: "Prospect lists built and refreshed by a pipeline, not by browser tabs.",
    problem:
      "Someone builds the target list by hand, one tab at a time, and it is already out of date by the time the first call is made. Half the rows are duplicates of accounts you already have.",
    how: [
      "You define the target — industry, location, size, and the signals that matter",
      "The pipeline collects from public and licensed sources on a schedule",
      "Records are de-duplicated against your CRM, verified and enriched",
      "The list arrives with the reason each row qualified, ready to work",
    ],
    automates: [
      "List building from public sources",
      "De-duplication against your CRM",
      "Email and phone verification",
      "Company and role enrichment",
      "Scoring against your criteria",
      "Scheduled refresh",
    ],
    example:
      "A B2B team wants firms in three cities that have just posted a particular job title. The pipeline checks weekly, drops anyone already in the CRM, verifies the contact details, and files the rest with the job post that triggered the match.",
    note: "We collect only from sources that permit it, honour rate limits, and keep the pipeline inside data-protection rules. If what you want is not lawful to collect, we will say so rather than build it.",
  },
  {
    id: "ai-marketing",
    index: "05",
    name: "AI Marketing",
    summary: "Creative produced at the rate paid media actually consumes it.",
    problem:
      "Ads need fresh creative every week. A small team cannot shoot, edit and write at that pace, so the same tired asset runs until performance falls off a cliff.",
    how: [
      "We agree the offer, the angles and the brand rules first",
      "Product and reference material goes in — real assets, not stock",
      "The pipeline generates video and image variants against those angles",
      "A person reviews and approves before anything is published or spent against",
    ],
    automates: [
      "Ad creative variants",
      "Short-form product video",
      "Product photography",
      "Copy variants for testing",
      "Social scheduling",
      "Performance reporting",
    ],
    example:
      "One product, three angles, nine cuts. The pipeline produces the variants overnight, a person picks the four worth spending on, and the reporting job tells you the following week which angle earned its budget.",
    note: "The videos on this page were produced with this pipeline. They are our own work, not a showreel of someone else's.",
  },
  {
    id: "image-generation",
    index: "06",
    name: "AI Image Generation",
    summary: "Catalogue and try-on imagery from references instead of a shoot.",
    problem:
      "Every new line needs photography, and a studio day costs more than the margin on a small range. So the listings go up with a phone photo taken against a wall.",
    how: [
      "Reference images go in — the garment, the product, the person",
      "The model composes them into a single consistent scene",
      "Variants are generated for colour, background and crop",
      "Output comes back at the sizes your channels need",
    ],
    automates: [
      "Virtual try-on",
      "Model generation",
      "Background replacement",
      "Colour and variant sets",
      "Batch catalogue output",
      "Marketplace-ready crops",
    ],
    example:
      "A clothing shop photographs a customer, uploads the two garments, and gets a composite of that customer wearing the outfit — ready for the shop's Instagram before they have left the counter.",
    note: "The composite below is one real generation: the three references that went in, and the single image that came out.",
  },
] as const;

/** Non-negotiables. The reason an automation can be trusted with real work. */
export const AI_GUARDRAILS: readonly { term: string; body: string }[] = [
  {
    term: "A person in the loop",
    body: "Anything that spends money, contacts someone for the first time, or cannot be undone waits for approval unless you decide otherwise.",
  },
  {
    term: "Shadow mode first",
    body: "New workflows run alongside the manual process and are compared against it before they are trusted to act alone.",
  },
  {
    term: "Every run logged",
    body: "Input, decision and output are stored. When a result is questioned, the answer is a record rather than a guess.",
  },
  {
    term: "Failure is handled",
    body: "Retries, a queue for what could not be processed, and an alert to a named person. A stuck workflow is never silent.",
  },
  {
    term: "Facts come from your systems",
    body: "Prices, dates, balances and stock are read from your database, never generated by a model. Language is generated; data is retrieved.",
  },
  {
    term: "Your data stays yours",
    body: "Credentials in a vault, least-privilege access, and provider training switched off. Sensitive steps can be kept off third-party models entirely.",
  },
  {
    term: "Cost ceilings and an off switch",
    body: "Usage budgets with alerts, so a loop cannot run up a bill overnight — and you can pause any workflow yourself without calling us.",
  },
] as const;

/** What we build on. Named tools, not a logo wall. */
export const AI_STACK: readonly { label: string; items: readonly string[] }[] = [
  {
    label: "Orchestration",
    items: ["n8n", "Webhooks", "Queues and retries", "Scheduled jobs"],
  },
  {
    label: "Models",
    items: [
      "LLM APIs",
      "Retrieval over your documents",
      "Structured extraction",
      "Speech to text",
      "Text to speech",
    ],
  },
  {
    label: "Channels",
    items: ["WhatsApp Business API", "Telephony", "Email", "Web chat", "SMS"],
  },
  {
    label: "Systems of record",
    items: ["Your CRM", "Google Workspace", "Postgres", "Spreadsheets", "Accounting tools"],
  },
] as const;

/** How an automation project runs. */
export const AI_PROCESS: readonly {
  index: string;
  title: string;
  body: string;
  meta: string;
}[] = [
  {
    index: "01",
    title: "Find the loop",
    body: "We list the repetitive work and pick the one with the best ratio of frequency to complexity. Part of this step is telling you which tasks should stay manual.",
    meta: "Output — candidate list, one chosen",
  },
  {
    index: "02",
    title: "Write down the rules",
    body: "The decisions a person makes today become explicit rules, with the exceptions named and an escalation path for everything else.",
    meta: "Output — decision rules, data map, escalation policy",
  },
  {
    index: "03",
    title: "Build one workflow",
    body: "One automation, end to end, connected to your real systems in a test environment. Small enough to judge, complete enough to be useful.",
    meta: "Output — one working automation",
  },
  {
    index: "04",
    title: "Run it in shadow",
    body: "It processes live events without acting, and we compare its decisions against what your team actually did. Disagreements are the fixes.",
    meta: "Output — comparison, corrections",
  },
  {
    index: "05",
    title: "Switch on, then extend",
    body: "It takes over with monitoring and a runbook handed to you. Once one loop is proven, the next one is cheaper — the plumbing already exists.",
    meta: "Output — live workflow, runbook, monitoring",
  },
] as const;

export const AI_FAQ: readonly FaqEntry[] = [
  {
    question: "Is this going to replace my team?",
    answer:
      "Not in the way people fear. What gets automated is the copying, the chasing and the first reply — the work nobody was hired for. Judgement, negotiation and anything with a relationship attached stays with your people, and the automation is designed to hand those cases over rather than fumble them. If a workflow could only work by removing a person's judgement, we will tell you it is a bad candidate.",
  },
  {
    question: "What does it cost to run?",
    answer:
      "Two parts, and we separate them so you can see both. There is a one-off build fee, quoted per workflow once we have mapped it, and there are running costs — model usage, telephony or messaging fees, hosting — which are billed by those providers and which we estimate before you commit. We set usage ceilings so the running cost cannot surprise you.",
  },
  {
    question: "How long before something is live?",
    answer:
      "A single well-defined workflow is a short project; the variable is how many systems it has to touch and how willing those systems are to be touched. You get a dated plan after the rules are written down, and the first thing you see is one working automation rather than a progress percentage.",
  },
  {
    question: "What happens when the AI gets something wrong?",
    answer:
      "It is designed on the assumption that it will. Confidence thresholds send uncertain cases to a person, approval steps sit in front of anything irreversible, shadow mode catches systematic errors before go-live, and every run is logged so a wrong answer can be traced to its input and corrected. Silent failure is the thing we engineer against.",
  },
  {
    question: "Is our data used to train AI models?",
    answer:
      "No. We use provider APIs with training disabled where that setting exists, keep credentials in a secrets vault rather than in workflow files, and give each automation only the access it needs. Where data is genuinely sensitive we can keep those steps off third-party models entirely, at some cost in capability — we will be straight with you about that trade-off.",
  },
  {
    question: "Do we own the automations?",
    answer:
      "Yes. Workflows run in accounts in your name, the definitions are exportable, and you get a runbook covering how each one works and how to pause it. There is no wrapper you have to keep licensing from us to keep your own automation running.",
  },
  {
    question: "Will it work with the software we already use?",
    answer:
      "Usually, and that is normally the point. Anything with an API or webhooks integrates directly; for tools without one we look at scheduled exports, email parsing or a database connection. Where a clean integration genuinely is not possible we will say so early rather than build something brittle around it.",
  },
  {
    question: "Is scraping leads legal?",
    answer:
      "It depends entirely on the source and the jurisdiction, which is why we treat it as a scoping question rather than a feature. We collect from public and licensed sources, respect terms and rate limits, and keep the pipeline within data-protection rules including lawful basis and deletion requests. If what you are asking for falls outside that, we will decline that part of the brief.",
  },
] as const;
