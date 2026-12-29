/** The order here matches the sections on the home page. */
export const SERVICES = [
  {
    id: "websites",
    name: "Website Development",
    label: "Websites",
    icon: "globe",
    color: "#76b4ff",
    summary: "Business sites and online stores",
    description: "Fast, accessible business websites and online stores with search optimization and analytics.",
  },
  {
    id: "apps",
    name: "App Development",
    label: "Apps",
    icon: "smartphone",
    color: "#ba93ff",
    summary: "Custom iOS and Android apps",
    description: "Custom iOS and Android apps, from interactive prototypes to store submission, with payments, notifications and API integrations.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp AI",
    label: "WhatsApp AI",
    icon: "message",
    color: "#51e4ac",
    summary: "Replies, bookings and follow-ups",
    description: "AI agents that reply on WhatsApp, qualify leads, book appointments and hand off to your team.",
  },
  {
    id: "voice",
    name: "Voice AI",
    label: "Voice AI",
    icon: "phone",
    color: "#58d4f5",
    summary: "Sales calls, support and follow-ups",
    description: "AI voice agents that make outbound sales calls, qualify leads, follow up on quotes and handle incoming support calls and bookings.",
  },
  {
    id: "automation",
    name: "Business Automation",
    label: "Automation",
    icon: "workflow",
    color: "#9694ff",
    summary: "Connected tools and workflows",
    description: "Automated workflows across CRMs, calendars, spreadsheets and payments.",
  },
  {
    id: "marketing",
    name: "AI Marketing",
    label: "AI Marketing",
    icon: "megaphone",
    color: "#f395cf",
    summary: "Video ads and paid campaigns",
    description: "AI-assisted videos, social content and paid campaigns with performance tracking.",
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];
