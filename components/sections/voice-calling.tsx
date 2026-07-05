import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Chip } from "@/components/primitives/chip";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { VoiceCall } from "@/components/sections/voice-call";
import {
  VOICE_AGENTS,
  VOICE_FEATURES,
  VOICE_SECTION,
} from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

/** 3 — AI Voice Calling. Live call interface, agent catalog, feature set. */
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
          <ul className="flex flex-wrap gap-2.5">
            {VOICE_FEATURES.map((f) => (
              <li
                key={f}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.02] px-3.5 py-2 text-[0.84rem] text-foreground"
              >
                <span className="size-1.5 rounded-full bg-violet-bright" />
                {f}
              </li>
            ))}
          </ul>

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
                <Chip
                  icon={resolveIcon(agent.icon)}
                  className="mb-0 size-10 shrink-0"
                />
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
