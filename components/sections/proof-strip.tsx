import { Container } from "@/components/primitives/container";
import { Reveal } from "@/components/motion/reveal";
import { PROOF } from "@/constants/content";

/** Muted, letterspaced logo row under an eyebrow. */
export function ProofStrip() {
  return (
    <section className="border-y border-border py-16 md:py-20">
      <Container>
        <Reveal>
          <p className="vn-eyebrow mb-10 text-center">{PROOF.eyebrow}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {PROOF.logos.map((logo) => (
              <li
                key={logo}
                className="font-display text-xl font-medium tracking-[-0.02em] text-muted/60 grayscale transition-all duration-[var(--vn-dur-std)] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-heading hover:opacity-100"
              >
                {logo}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
