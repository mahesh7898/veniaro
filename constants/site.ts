export const SITE = {
  name: "Veniaro",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veniaro.com",
  defaultTitle: "Veniaro | AI systems that automate your business operations",
  description:
    "Veniaro is an AI Automation & Website Development Company. We build AI websites, WhatsApp agents, voice callers, workflow automation, AI marketing, and image generation that save time, grow revenue, and cut manual work.",
  twitter: "@Veniaro_co",
  email: "hello@veniaro.in",
  // Primary contact is WhatsApp. `phone` is the display number; `whatsapp`
  // is the click-to-chat deep link (digits only, no + or spaces).
  phone: "+91 8799062644",
  whatsapp: "https://wa.me/918799062644",
  logo: "/logo/veniaro-logo.png",
  // Reused across all schema @id links so the entity graph stays connected.
  schemaId: "https://veniaro.com/#organization",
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
    "AI Receptionist",
    "AI WhatsApp Automation",
    "Website Development",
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
