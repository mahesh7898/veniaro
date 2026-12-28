/**
 * Canonical origin, with any trailing slash removed.
 *
 * Normalised because several schema `@id`s are built by string concatenation
 * (`${SITE.url}/#website`), which would produce a double slash if the env var
 * ever ends in one — and a malformed `@id` silently disconnects that node from
 * the rest of the entity graph.
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://veniaro.com").replace(
  /\/+$/,
  "",
);

export const SITE = {
  name: "Veniaro",
  url: SITE_URL,

  // V2 positioning: three capabilities, one team. Used verbatim as the
  // fallback title (buildMetadata only appends " | Veniaro" to titles that are
  // passed in), so the brand has to be in the string itself.
  defaultTitle: "Veniaro | Websites, applications & AI systems",
  description:
    "Veniaro builds websites, applications and AI systems for modern businesses. Strategy, design, engineering and automation — under one roof.",
  twitter: "@Veniaro_co",
  email: "hello@veniaro.in",
  // Primary contact is WhatsApp. `phone` is the display number; `whatsapp`
  // is the click-to-chat deep link (digits only, no + or spaces).
  phone: "+91 8799062644",
  whatsapp: "https://wa.me/918799062644",
  logo: "/logo/veniaro-logo.png",
  // Reused across all schema @id links so the entity graph stays connected.
  // Derived from `url` rather than hardcoded: with a hardcoded veniaro.com the
  // Organization node would sit on a different origin from every other node
  // the moment NEXT_PUBLIC_SITE_URL pointed anywhere else, and the graph would
  // read as two unrelated entities.
  schemaId: `${SITE_URL}/#organization`,
  // Postal address for LocalBusiness / Organization structured data.
  address: {
    country: "IN",
    region: "Maharashtra",
    locality: "Mumbai",
  },
  // Target keyword set — surfaced in metadata + schema:knowsAbout/about.
  keywords: [
    "Website Development",
    "Application Development",
    "Custom Web Applications",
    "AI Automation",
    "AI Voice Calling",
    "AI Receptionist",
    "AI WhatsApp Automation",
    "SEO Services",
    "AEO Services",
    "GEO Services",
    "AI Marketing",
    "AI Image Generation",
    "AI Workflow Automation",
    "Business Automation",
    "CRM Automation",
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/veniaro/about/?viewAsMember=true",
    instagram: "https://www.instagram.com/veniaro.co/",
    x: "https://x.com/Veniaro_co",
  },
} as const;

export type AccentKey = "violet" | "blue" | "indigo" | "cyan";
