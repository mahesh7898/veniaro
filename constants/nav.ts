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
