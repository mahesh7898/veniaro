export const SITE = {
  name: "Veniaro",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veniaro.in",
  defaultTitle: "Veniaro | AI systems that automate your business operations",
  description:
    "Veniaro is an AI automation company. We build AI websites, WhatsApp agents, voice callers, workflow automation, lead generation, and image generation that save time, grow revenue, and cut manual work.",
  twitter: "@veniaro",
  email: "hello@veniaro.in",
  // Primary contact is WhatsApp. `phone` is the display number; `whatsapp`
  // is the click-to-chat deep link (digits only, no + or spaces).
  phone: "+91 8799062644",
  whatsapp: "https://wa.me/918799062644",
  address: {
    line1: "3rd Floor, 211",
    line2: "VIP Galleria, Althan Canal Rd",
    locality: "Althan, Surat",
    region: "Gujarat",
    postalCode: "395007",
    country: "IN",
    /** Single-line form for compact contexts (footer, meta). */
    full: "3rd Floor, 211, VIP Galleria, Althan Canal Rd, Althan, Surat, Gujarat 395007",
  },
  social: {
    linkedin: "https://linkedin.com/company/veniaro",
    instagram: "https://instagram.com/veniaro",
    youtube: "https://youtube.com/@veniaro",
  },
} as const;

export type AccentKey = "violet" | "blue" | "indigo" | "cyan";
