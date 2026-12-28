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
  alt: "Veniaro — websites, applications and AI systems",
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
    // No `potentialAction`/SearchAction: the site has no search endpoint. It
    // previously declared one pointing at `${SITE.url}/#contact?q=…`, which was
    // both a contact anchor rather than a search, and an anchor that stopped
    // existing when the V2 homepage replaced the single-page site.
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
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.address.country,
      addressRegion: SITE.address.region,
      addressLocality: SITE.address.locality,
    },
    parentOrganization: { "@id": SITE.schemaId },
    sameAs: Object.values(SITE.social),
    // No `priceRange` and no `openingHoursSpecification`. The first said "$$",
    // which is an invented price signal and contradicts what every route says
    // about pricing ("quoted per project once the scope is clear"). The second
    // declared 00:00–23:59 on all seven days, i.e. a round-the-clock staffing
    // claim nothing on the site supports. Both are optional properties; an
    // absent property costs nothing, a false one is fabricated credibility.
  };
}

/**
 * WebPage schema — links the current page into the Organization graph.
 *
 * `topics` becomes `about`. It defaults to the whole brand keyword set, but
 * every route should pass its own list: an answer engine reading four pages
 * that each claim to be about all fifteen Veniaro keywords learns nothing
 * about which page answers which question, and `about` is one of the few
 * places we can say "this page is the one about voice agents" in a form a
 * machine reads literally. Keep each list short and true to the page.
 */
export function webpageJsonLd({
  path = "/",
  title = SITE.defaultTitle,
  description = SITE.description,
  topics = SITE.keywords,
}: {
  path?: string;
  title?: string;
  description?: string;
  topics?: readonly string[];
} = {}) {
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
    // Omitted entirely when a page passes no topics — an empty `about` array is
    // noise a validator has to step over rather than a signal.
    ...(topics.length
      ? { about: topics.map((topic) => ({ "@type": "Thing", name: topic })) }
      : {}),
    publisher: { "@id": SITE.schemaId },
  };
}

/**
 * ContactPage — the same WebPage node, typed so a crawler knows this is where
 * you get in touch rather than another marketing page. Kept separate instead of
 * adding a `type` argument to `webpageJsonLd` so the common case stays a
 * one-liner.
 */
export function contactPageJsonLd({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return { ...webpageJsonLd({ path, title, description, topics: [] }), "@type": "ContactPage" };
}

/**
 * The three capabilities, as Service nodes with provider linkage to the
 * Organization. Used by `servicesCatalogJsonLd`, which `app/layout.tsx` emits
 * on every route.
 *
 * Rewritten during the homepage swap. It previously listed six services whose
 * URLs were homepage fragments (`/#whatsapp`, `/#voice`, …) — valid while the
 * site was one long page, dead the moment `/` became the V2 homepage. Each
 * entry now resolves to a real route, and the six AI systems live in the
 * OfferCatalog of the `/ai-automation` Service node instead of being promoted
 * to top-level services of their own.
 */
export const SERVICE_CATALOG: Array<{ name: string; description: string; url: string }> = [
  {
    name: "Website Development",
    description:
      "Business, ecommerce and landing-page websites built for speed, clarity and findability, with SEO, AEO and GEO handled as part of the build.",
    url: `${SITE.url}/websites`,
  },
  {
    name: "Application Development",
    description:
      "Internal tools, customer portals, dashboards and integrations, shaped around how the business already works rather than around a product's assumptions.",
    url: `${SITE.url}/applications`,
  },
  {
    name: "AI Automation",
    description:
      "AI agents and automated workflows — WhatsApp and voice agents, business process automation, lead pipelines and AI content — wired into the systems a business already runs.",
    url: `${SITE.url}/ai-automation`,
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

/** Per-service Service schema. Superseded by `servicePageJsonLd` — see below. */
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

/**
 * Service node for a V2 capability route (/websites, /applications,
 * /ai-automation).
 *
 * Distinct from `serviceJsonLd`, which derives everything from the
 * `SERVICE_CATALOG` entry of the same name and so cannot carry a page's own
 * description, offerings or `@id`. This one takes the route's real copy, which
 * means the Service entity and the page a visitor lands on say the same thing.
 * `offerings` becomes an OfferCatalog — the list of things we build inside that
 * discipline — which is what answer engines quote when asked "what kind of X
 * does Veniaro build".
 *
 * `serviceJsonLd` now has no callers and goes with the legacy teardown.
 */
export function servicePageJsonLd({
  name,
  description,
  path,
  serviceType,
  offerings = [],
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  offerings?: readonly string[];
}) {
  const url = new URL(path, SITE.url).toString();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: serviceType ?? name,
    description,
    url,
    provider: { "@id": SITE.schemaId },
    areaServed: "Worldwide",
    availableChannel: { "@type": "ServiceChannel", serviceUrl: url },
    ...(offerings.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name,
            itemListElement: offerings.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item },
            })),
          },
        }
      : {}),
  };
}

/**
 * FAQPage from whatever entries the page's <Faq> renders, so the markup and
 * the schema can never drift apart. `lib/faq-jsonld.ts` is the legacy
 * equivalent and is hardwired to the old homepage FAQ set.
 */
export function faqPageJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
  path?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(path ? { "@id": `${new URL(path, SITE.url).toString()}#faq` } : {}),
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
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
