/**
 * /contact route content.
 *
 * Split out for the same reason as the other routes: copy is data, so wording
 * changes never touch markup. This one earns its file for a second reason —
 * `CONTACT.responseTime` is stated on the page, in the page's own meta
 * description and again in the form's success panel, and three hardcoded copies
 * of a promise is how a site ends up promising two different things.
 *
 * It is a process description, not a metric: nothing here claims a result.
 */

export const CONTACT = {
  path: "/contact",
  /** `buildMetadata` appends " | Veniaro" — never include it here. */
  title: "Start a project",
  /**
   * How quickly we reply. Phrased as a bare noun so it reads correctly in every
   * sentence that consumes it ("replies within …", "We reply within …").
   */
  responseTime: "one business day",
} as const;

export const CONTACT_DESCRIPTION = `Tell us what you need built — a website, an application, or an AI automation system. Veniaro replies within ${CONTACT.responseTime}.`;

export const CONTACT_HERO = {
  label: "Start a project",
  index: "00",
  heading: "Tell us what to build.",
  lead: "Websites, applications and AI systems. Describe the problem in your own words — we will tell you honestly whether we are the right team for it.",
} as const;

/** What happens after the form is sent. Process, not promises. */
export const CONTACT_NEXT_STEPS: readonly {
  step: string;
  title: string;
  body: string;
}[] = [
  {
    step: "01",
    title: "We read it",
    body: "Your enquiry goes straight to the people who would build the work — not a sales queue.",
  },
  {
    step: "02",
    title: `We reply within ${CONTACT.responseTime}`,
    body: "Either with questions, or with a call slot if the scope is already clear.",
  },
  {
    step: "03",
    title: "We scope it together",
    body: "A short call to agree what the thing has to do, what it will cost, and how long it takes.",
  },
] as const;

/** Post-submit confirmation, rendered by `components/v2/project-form.tsx`. */
export const CONTACT_SUCCESS = {
  title: "Enquiry received.",
  body: `We read every message ourselves and reply within ${CONTACT.responseTime}.`,
} as const;
