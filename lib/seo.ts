import type { Metadata } from "next";
import { SITE } from "@/constants/site";

interface SeoInput {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  /** Override the default OG image (defaults to /opengraph-image). */
  ogImage?: string;
}

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Veniaro — AI systems that automate your business operations",
} as const;

/**
 * Build per-route metadata with sensible Veniaro defaults:
 * title, description, canonical, OG, Twitter, robots, icons, manifest, and
 * category/publisher hints. Single source of truth so every route inherits
 * the same SEO surface.
 */
export function buildMetadata({
  title,
  description = SITE.description,
  path = "/",
  noIndex = false,
  ogImage = OG_IMAGE.url,
}: SeoInput = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.defaultTitle;
  const url = new URL(path, SITE.url).toString();
  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : new URL(ogImage, SITE.url).toString();

  return {
    title: fullTitle,
    description,
    keywords: [...SITE.keywords],
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    category: "technology",
    publisher: SITE.name,
    authors: [{ name: SITE.name, url: SITE.url }],
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url,
      locale: "en_IN",
      images: [{ url: imageUrl, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: SITE.twitter,
      images: [imageUrl],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
  };
}

/* ---------------------------------------------------------------------
   JSON-LD structured data
   Every export below is a plain object — embed with
   `<script type="application/ld+json" dangerouslySetInnerHTML={...} />`.
   Reuse `SITE.schemaId` as the @id for the Organization so the entity
   graph is connected across every page.
   --------------------------------------------------------------------- */

/** Organization + WebSite JSON-LD for the home page. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SITE.schemaId,
    name: SITE.name,
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: new URL(SITE.logo, SITE.url).toString(),
    },
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    foundingDate: "2024",
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.address.country,
      addressRegion: SITE.address.region,
      addressLocality: SITE.address.locality,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
        url: SITE.url,
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: Object.values(SITE.social),
    knowsAbout: [...SITE.keywords],
  };
}

/** WebSite schema with a SearchAction potential action and `inLanguage`. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-IN",
    publisher: { "@id": SITE.schemaId },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/#contact?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

/** LocalBusiness variant — supplements the Organization for local SEO. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#localbusiness`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    image: new URL(SITE.logo, SITE.url).toString(),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.address.country,
      addressRegion: SITE.address.region,
      addressLocality: SITE.address.locality,
    },
    parentOrganization: { "@id": SITE.schemaId },
    sameAs: Object.values(SITE.social),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

/** WebPage schema — links the current page into the Organization graph. */
export function webpageJsonLd({
  path = "/",
  title = SITE.defaultTitle,
  description = SITE.description,
}: { path?: string; title?: string; description?: string } = {}) {
  const url = new URL(path, SITE.url).toString();
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: SITE.keywords.map((kw) => ({ "@type": "Thing", name: kw })),
    publisher: { "@id": SITE.schemaId },
  };
}

/**
 * Six flagship Veniaro services — rendered as Service nodes with provider
 * linkage to the Organization. Used by `servicesCatalogJsonLd`.
 */
export const SERVICE_CATALOG: Array<{ name: string; description: string; url: string }> = [
  {
    name: "Website Development",
    description:
      "Premium business, ecommerce, and SaaS websites built for speed, accessibility, and conversion, with SEO, AEO, and GEO baked in.",
    url: `${SITE.url}/#websites`,
  },
  {
    name: "AI WhatsApp Automation",
    description:
      "Conversational AI agents that reply on WhatsApp 24/7, qualify leads, book appointments, and hand off to humans when needed.",
    url: `${SITE.url}/#whatsapp`,
  },
  {
    name: "AI Voice Calling",
    description:
      "Human-like voice agents powered by AI Receptionist Voice that handle inbound and outbound calls for sales, support, and bookings.",
    url: `${SITE.url}/#voice`,
  },
  {
    name: "AI Business Automation",
    description:
      "Workflow automation across CRM, calendars, sheets, and payments, triggered by real events and executed against the systems you already run.",
    url: `${SITE.url}/#automation`,
  },
  {
    name: "AI Marketing",
    description:
      "AI-powered content, UGC ads, and paid campaigns produced, scheduled, and optimised end to end for compounding growth.",
    url: `${SITE.url}/#marketing`,
  },
  {
    name: "AI Image Generation",
    description:
      "Virtual try-on, model generation, and studio-quality product imagery from a single photo and a product shot.",
    url: `${SITE.url}/#images`,
  },
];

/** ItemList of all services — improves SERP coverage of the product set. */
export function servicesCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE.url}/#services`,
    name: "Veniaro Services",
    itemListElement: SERVICE_CATALOG.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: s.url,
      description: s.description,
    })),
  };
}

/** Per-service Service schema. Currently the home page only embeds the list. */
export function serviceJsonLd(name: string) {
  const svc = SERVICE_CATALOG.find((s) => s.name === name);
  if (!svc) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: svc.name,
    name: svc.name,
    description: svc.description,
    url: svc.url,
    provider: { "@id": SITE.schemaId },
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: svc.url,
    },
  };
}

/** BreadcrumbList for the home page (a single "Home" entry). */
export function breadcrumbJsonLd(
  items: Array<{ name: string; href: string }> = [{ name: "Home", href: "/" }],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.href, SITE.url).toString(),
    })),
  };
}
