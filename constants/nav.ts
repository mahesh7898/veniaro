export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Websites", href: "#websites" },
  { label: "WhatsApp AI", href: "#whatsapp" },
  { label: "Voice AI", href: "#voice" },
  { label: "Automation", href: "#automation" },
  { label: "AI Marketing", href: "#marketing" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_NAV: { title: string; items: NavItem[] }[] = [
  {
    title: "Products",
    items: [
      { label: "Website Development", href: "#websites" },
      { label: "AI WhatsApp Automation", href: "#whatsapp" },
      { label: "AI Voice Calling", href: "#voice" },
      { label: "AI Business Automation", href: "#automation" },
    ],
  },
  {
    title: "More products",
    items: [
      { label: "AI Marketing", href: "#marketing" },
      { label: "AI Image Generation", href: "#images" },
      { label: "All products", href: "#products" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Why Veniaro", href: "#why" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Get started",
    items: [
      { label: "Book a consultation", href: "#contact" },
      { label: "Explore solutions", href: "#products" },
    ],
  },
];

/* ---------------------------------------------------------------------------
   V2 navigation — real routes, not hash anchors.

   Kept separate from PRIMARY_NAV/FOOTER_NAV above so the legacy single-page
   site keeps its anchor links while V2 routes ship. The legacy exports are
   deleted with the legacy route group.
   --------------------------------------------------------------------------- */

export const SITE_NAV: NavItem[] = [
  { label: "Websites", href: "/websites" },
  { label: "Applications", href: "/applications" },
  { label: "AI Automation", href: "/ai-automation" },
];

export const SITE_CTA: NavItem = { label: "Start a Project", href: "/contact" };

export const SITE_FOOTER_NAV: { title: string; items: NavItem[] }[] = [
  {
    title: "What we build",
    items: [
      { label: "Websites", href: "/websites" },
      { label: "Applications", href: "/applications" },
      { label: "AI Automation", href: "/ai-automation" },
    ],
  },
  {
    title: "AI systems",
    items: [
      { label: "AI WhatsApp Agent", href: "/ai-automation#whatsapp-agent" },
      { label: "AI Voice Agents", href: "/ai-automation#voice-agents" },
      { label: "Workflow Automation", href: "/ai-automation#workflow-automation" },
      { label: "Lead Scraper", href: "/ai-automation#lead-scraper" },
      { label: "AI Marketing", href: "/ai-automation#ai-marketing" },
      { label: "AI Image Generation", href: "/ai-automation#image-generation" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "How we work", href: "/#how-we-work" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
