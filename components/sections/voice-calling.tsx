import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { VoiceCall } from "@/components/sections/voice-call";
import { VOICE_AGENTS, VOICE_FEATURES, VOICE_SECTION } from "@/constants/content";

/** 3 — AI Voice Calling. Live call interface, premium feature cards, agent catalog. */
export function VoiceCalling() {
  return (
    <Section
      id="voice"
      eyebrow={VOICE_SECTION.eyebrow}
      title={VOICE_SECTION.title}
      lead={VOICE_SECTION.body}
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="slide-right">
          <VoiceCall />
        </Reveal>

        <div>
          <p className="vn-eyebrow mb-6">Powered by AI Receptionist Voice</p>
          <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {VOICE_FEATURES.map((feature) => (
              <StaggerItem key={feature} className="h-full">
                <Card
                  interactive
                  className="flex h-full items-center gap-3 !p-4"
                >
                  <span
                    aria-hidden
                    className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-[image:var(--vn-grad-brand)]/15 text-violet-bright"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(37,99,235,0.12))",
                    }}
                  >
                    <span className="block size-1.5 rounded-full bg-violet-bright shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
                  </span>
                  <p className="text-[0.88rem] font-medium leading-tight text-foreground">
                    {feature}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-9">
            <Magnetic>
              <Button asChild variant="primary" arrow size="lg">
                <a href={VOICE_SECTION.cta.href}>{VOICE_SECTION.cta.label}</a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Agent catalog */}
      <div className="mt-16 border-t border-border pt-12">
        <p className="vn-eyebrow mb-8">An AI agent for every kind of call</p>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {VOICE_AGENTS.map((agent) => (
            <StaggerItem key={agent.name} className="h-full">
              <Card interactive className="flex h-full items-center gap-4 !p-5">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-surface-2 text-violet-bright"
                >
                  <span className="block size-1.5 rounded-full bg-[image:var(--vn-grad-brand)] shadow-[0_0_10px_rgba(139,92,246,0.55)]" />
                </span>
                <h3 className="font-display text-[0.98rem] font-semibold leading-tight text-heading">
                  {agent.name}
                </h3>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
