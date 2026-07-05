import type { Metadata } from "next";
import { SITE } from "@/constants/site";

interface SeoInput {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

/**
 * Build per-route metadata with sensible Veniaro defaults,
 * OpenGraph + Twitter cards, and canonical URLs.
 */
export function buildMetadata({
  title,
  description = SITE.description,
  path = "/",
  noIndex = false,
}: SeoInput = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.defaultTitle;
  const url = new URL(path, SITE.url).toString();

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: SITE.twitter,
    },
  };
}

/** Organization + WebSite JSON-LD for the home page. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: SITE.phone,
      email: SITE.email,
    },
    sameAs: Object.values(SITE.social),
  };
}
