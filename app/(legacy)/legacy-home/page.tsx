import type { Metadata } from "next";
import { AiMarketing } from "@/components/sections/ai-marketing";
import { BusinessAutomation } from "@/components/sections/business-automation";
import { ConsultationCta } from "@/components/sections/consultation-cta";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { ImageGeneration } from "@/components/sections/image-generation";
import { ProductNav } from "@/components/sections/product-nav";
import { VoiceCalling } from "@/components/sections/voice-calling";
import { WebsiteDev } from "@/components/sections/website-dev";
import { WhatsappAutomation } from "@/components/sections/whatsapp-automation";
import { WhyVeniaro } from "@/components/sections/why-veniaro";
import { buildMetadata } from "@/lib/seo";

/**
 * The pre-V2 dark single-page site, parked at `/legacy-home`.
 *
 * It used to be `/`. It is kept only so the old and new homepages can be
 * compared in a browser during the swap, and it is deleted — along with the
 * whole `(legacy)` group and the twelve section components below, which nothing
 * else imports — at the finish gate.
 *
 * Two deliberate changes from the version that served `/`:
 *
 * 1. `noIndex`, so it cannot compete with the real homepage in search results
 *    if this state is ever deployed.
 * 2. The three JSON-LD blocks are gone. `faqJsonLd()`, `webpageJsonLd()` and
 *    `breadcrumbJsonLd()` all default to describing the homepage, so leaving
 *    them here would publish a second, contradictory WebPage and FAQPage for a
 *    URL that is no longer `/`.
 *
 * Content warning for anyone tempted to salvage from this page: the sections
 * below still contain the fabricated proof the V2 brief rules out — invented
 * client logos, named testimonials, case studies, products and pricing, plus
 * the unverifiable "200+ Premium AI Voices" and "100+ Languages" claims. None
 * of it may be carried into V2.
 */
export const metadata: Metadata = buildMetadata({
  title: "Legacy homepage",
  description:
    "Archived pre-V2 homepage, kept temporarily for comparison. Not indexed.",
  path: "/legacy-home",
  noIndex: true,
});

export default function LegacyHomePage() {
  return (
    <>
      <Hero />
      <ProductNav />
      <WebsiteDev />
      <WhatsappAutomation />
      <VoiceCalling />
      <BusinessAutomation />
      <AiMarketing />
      <ImageGeneration />
      <WhyVeniaro />
      <ConsultationCta />
      <Faq />
      <Contact />
    </>
  );
}
