import { SERVICES } from "./services";

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = SERVICES.map(({ label, id }) => ({
  label,
  href: `/#${id}`,
}));

const serviceLinks = SERVICES.map(({ name, id }) => ({
  label: name,
  href: `/#${id}`,
}));

export const FOOTER_NAV: { title: string; items: NavItem[] }[] = [
  { title: "Services", items: serviceLinks.slice(0, 3) },
  { title: "More services", items: serviceLinks.slice(3) },
  {
    title: "Company",
    items: [
      { label: "Why Veniaro", href: "/#why" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Get started",
    items: [
      { label: "Start a project", href: "/#contact" },
      { label: "Explore services", href: "/#products" },
    ],
  },
];
