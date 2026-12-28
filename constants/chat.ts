import { SITE } from "@/constants/site";

/**
 * Veniaro AI — every string the chat surface shows.
 *
 * Kept out of the components for the usual reason (copy changes shouldn't be
 * component edits) and one specific one: the honesty rules in the brief apply
 * to the assistant as much as to the pages. Nothing here claims a capability,
 * a response time or a credential Veniaro cannot back up, and the unconfigured
 * and error states hand the visitor a human rather than inventing an answer.
 */

/**
 * Set `NEXT_PUBLIC_CHAT_ENABLED=false` to hide the assistant everywhere without
 * touching code — useful before the n8n workflow is live. Read at build time,
 * as all `NEXT_PUBLIC_*` values are.
 */
export const CHAT_ENABLED = process.env.NEXT_PUBLIC_CHAT_ENABLED !== "false";

export const CHAT = {
  /** Product name, used in the header, the launcher and the aria labels. */
  name: "Veniaro AI",
  launcherLabel: "Ask Veniaro AI",
  title: "Veniaro AI",
  /**
   * Header status. `statusOnline` is only shown when the route has not reported
   * a missing backend — an assistant that says "Online" while its webhook is
   * unset is lying in one word.
   */
  statusOnline: "Online",
  statusOffline: "Not connected",
  subtitle: "Scoping assistant",

  /**
   * First message. States what it is for and what it is not, because a
   * visitor who expects a human and gets a model feels misled — and because
   * the honest boundary is also the useful one.
   */
  greeting:
    "Hi — I can help you work out what you actually need: a website, an application, an automation, or a mix. Tell me what you are trying to fix, or pick a starting point below.",

  /** The four openers from the brief. Sent verbatim as the first message. */
  quickActions: [
    "Build a website",
    "Build an application",
    "Automate my business",
    "Talk to Veniaro",
  ],

  composerPlaceholder: "Describe what you need…",
  sendLabel: "Send",
  thinkingLabel: "Thinking",

  /** Shown under the composer, always. Not a modal, not dismissible. */
  disclaimer: "Veniaro AI can get things wrong. Anything commercial we confirm in writing.",

  /** Rendered when the backend is not configured. No fake reply, ever. */
  offline: {
    heading: "Veniaro AI is not connected yet.",
    body: "The assistant is being wired up. In the meantime you will get a faster answer from us directly — we reply to every message ourselves.",
  },

  /** Generic failure copy. The route's own message is preferred when it sends one. */
  error: "Something went wrong on our side. Try again, or reach us directly.",

  /** Escape hatches, offered in the offline state and after any failure. */
  fallbacks: {
    whatsappLabel: "WhatsApp us",
    whatsappHref: SITE.whatsapp,
    emailLabel: SITE.email,
    emailHref: `mailto:${SITE.email}`,
    formLabel: "Start a project",
    formHref: "/contact",
  },

  /** Speaker labels on the transcript. Mono, uppercase, drawn as meta. */
  roleLabels: { user: "You", assistant: "Veniaro AI" },

  closeLabel: "Close Veniaro AI",
  resetLabel: "New conversation",
} as const;

/**
 * The bubble the bot can show while the panel is closed.
 *
 * Three rules, because an assistant that talks at people unprompted is the
 * fastest way to make a good widget annoying:
 *
 * 1. **One per visit.** The first-visit line is stored in `sessionStorage`, so
 *    it does not reappear on every route change or on a return scroll.
 * 2. **One contextual line per route, at most.** Shown after the visitor has
 *    actually read some of the page (see the dwell in `useBotNudge`), never
 *    stacked on the greeting, and never while the panel is open.
 * 3. **Dismissed for good.** Closing the bubble or opening the panel ends
 *    nudges for the rest of the session. There is no second attempt.
 *
 * `hover` is not a nudge — it appears only while the pointer is on the widget,
 * so it is a response rather than an interruption.
 */
export const BOT_NUDGES = {
  hover: "Need a hand?",
  firstVisit: "Hey — I'm Veniaro AI. Need help with a website, an app, or automation?",
  /**
   * Keyed by route. Deliberately phrased as an offer to help with the thing the
   * page is about, not as a sales prompt — and there is no entry for `/contact`
   * beyond the shortest possible one, because a visitor already on the form
   * does not need a chat bubble in the way.
   */
  byRoute: {
    "/": "Not sure which of the three you need? Ask me.",
    "/websites": "Building something new, or replacing a site that is not working?",
    "/applications": "Tell me the process that is costing you time.",
    "/ai-automation": "Want to see how we would automate one of these?",
    "/contact": "Ready to build?",
  } as Record<string, string>,
  dismissLabel: "Dismiss",
} as const;
