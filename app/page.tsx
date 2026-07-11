import { Hero } from "@/components/sections/hero";
import { ProductNav } from "@/components/sections/product-nav";
import { WebsiteDev } from "@/components/sections/website-dev";
import { WhatsappAutomation } from "@/components/sections/whatsapp-automation";
import { VoiceCalling } from "@/components/sections/voice-calling";
import { BusinessAutomation } from "@/components/sections/business-automation";
import { AiMarketing } from "@/components/sections/ai-marketing";
import { ImageGeneration } from "@/components/sections/image-generation";
import { WhyVeniaro } from "@/components/sections/why-veniaro";
import { ConsultationCta } from "@/components/sections/consultation-cta";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { faqJsonLd } from "@/lib/faq-jsonld";
import { breadcrumbJsonLd, webpageJsonLd } from "@/lib/seo";

/**
 * Home page. A Server Component composing Veniaro's AI-automation product
 * rhythm in order:
 * Hero → Product index → Website Development → AI WhatsApp → AI Voice →
 * AI Business Automation → AI Marketing → AI Image Generation → Why Veniaro →
 * Consultation CTA → FAQ → Contact. (Footer lives in the layout.)
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }}
      />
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
