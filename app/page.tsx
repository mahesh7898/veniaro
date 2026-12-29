import { ServiceProvider } from "@/components/forms/service-interest";
import { Hero } from "@/components/sections/hero";
import { ProductNav } from "@/components/sections/product-nav";
import { WebsiteDev } from "@/components/sections/website-dev";
import { WhatsappAutomation } from "@/components/sections/whatsapp-automation";
import { VoiceCalling } from "@/components/sections/voice-calling";
import { BusinessAutomation } from "@/components/sections/business-automation";
import { AiMarketing } from "@/components/sections/ai-marketing";
import { AppDevelopment } from "@/components/sections/app-development";
import { WhyVeniaro } from "@/components/sections/why-veniaro";
import { ConsultationCta } from "@/components/sections/consultation-cta";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { faqJsonLd } from "@/lib/faq-jsonld";
import { breadcrumbJsonLd, webpageJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <ServiceProvider>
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
      <AppDevelopment />
      <WhatsappAutomation />
      <VoiceCalling />
      <BusinessAutomation />
      <AiMarketing />
      <WhyVeniaro />
      <ConsultationCta />
      <Faq />
      <Contact />
    </ServiceProvider>
  );
}
