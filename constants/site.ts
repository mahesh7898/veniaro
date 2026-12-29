const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://veniaro.com").origin;

export const SITE = {
  name: "Veniaro",
  url: siteUrl,
  defaultTitle: "Veniaro | Website & App Development, AI Automation",
  description:
    "Veniaro builds custom websites, iOS and Android apps, WhatsApp and voice AI agents, business automation and marketing campaigns. Based in Mumbai.",
  email: "contact@veniaro.com",
  // Primary contact is WhatsApp. `phone` is the display number; `whatsapp`
  // is the click-to-chat deep link (digits only, no + or spaces).
  phone: "+91 8799062644",
  whatsapp: "https://wa.me/918799062644",
  logo: "/logo/veniaro-logo.png",
  // Reused across all schema @id links so the entity graph stays connected.
  schemaId: `${siteUrl}/#organization`,
  // Postal address for LocalBusiness / Organization structured data.
  address: {
    country: "IN",
    region: "Maharashtra",
    locality: "Mumbai",
  },
  // Target keyword set — surfaced in metadata + schema:knowsAbout/about.
  keywords: [
    "AI Automation",
    "AI Voice Calling",
    "Outbound AI Sales Calls",
    "AI Lead Qualification",
    "AI Customer Support",
    "AI Receptionist",
    "AI WhatsApp Automation",
    "Website Development",
    "App Development",
    "iOS and Android App Development",
    "SEO Services",
    "AEO Services",
    "GEO Services",
    "AI Marketing",
    "AI Workflow Automation",
    "Business Automation",
    "CRM Automation",
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/veniaro/about/?viewAsMember=true",
  },
} as const;

export type AccentKey = "violet" | "blue" | "indigo" | "cyan";
