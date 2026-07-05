import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, FAQ_SECTION } from "@/constants/content";

export function Faq() {
  return (
    <section id="faq" className="py-[var(--vn-section-y)] scroll-mt-28">
      <Container className="max-w-3xl">
        <Reveal className="mb-[var(--vn-block)] flex flex-col items-center text-center">
          <Eyebrow plain className="mb-5">{FAQ_SECTION.eyebrow}</Eyebrow>
          <h2 className="vn-h2">{FAQ_SECTION.title}</h2>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
