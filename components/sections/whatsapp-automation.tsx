import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { CheckList } from "@/components/primitives/check-list";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { WhatsappChat } from "@/components/sections/whatsapp-chat";
import {
  WHATSAPP_FEATURES,
  WHATSAPP_FLOW,
  WHATSAPP_SECTION,
} from "@/constants/content";

/** 2 — AI WhatsApp Automation. Animated chat beside the workflow + features. */
export function WhatsappAutomation() {
  return (
    <Section
      id="whatsapp"
      eyebrow={WHATSAPP_SECTION.eyebrow}
      title={WHATSAPP_SECTION.title}
      lead={WHATSAPP_SECTION.body}
    >
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal variant="slide-right">
          <WhatsappChat />
        </Reveal>

        <div>
          {/* Workflow pipeline */}
          <p className="vn-eyebrow mb-6">How it works</p>
          <Stagger className="relative flex flex-col">
            {WHATSAPP_FLOW.map((step, i) => {
              const last = i === WHATSAPP_FLOW.length - 1;
              return (
                <StaggerItem key={step}>
                  <div className="relative flex items-start gap-4 pb-5">
                    {/* connector */}
                    {!last && (
                      <span
                        aria-hidden
                        className="absolute left-[15px] top-9 h-[calc(100%-1.5rem)] w-px bg-[linear-gradient(180deg,var(--vn-border-strong),transparent)]"
                      />
                    )}
                    <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[image:var(--vn-grad-brand)] font-mono text-[0.62rem] font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1 text-[0.94rem] font-medium text-foreground">
                      {step}
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Features */}
          <div className="mt-8 border-t border-border pt-8">
            <p className="vn-eyebrow mb-5">Features</p>
            <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              <CheckList items={WHATSAPP_FEATURES.slice(0, 5)} />
              <CheckList items={WHATSAPP_FEATURES.slice(5)} />
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={WHATSAPP_SECTION.primaryCta.href}>
                  {WHATSAPP_SECTION.primaryCta.label}
                </a>
              </Button>
            </Magnetic>
            <Button asChild variant="ghost" arrow>
              <a href={WHATSAPP_SECTION.secondaryCta.href}>
                {WHATSAPP_SECTION.secondaryCta.label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
