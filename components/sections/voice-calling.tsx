import { Section } from "@/components/primitives/section";
import { CheckList } from "@/components/primitives/check-list";
import { ServiceDetails } from "@/components/primitives/service-details";
import { ServiceLink } from "@/components/forms/service-interest";
import { VoiceCall } from "@/components/sections/voice-call";
import { VOICE_AGENTS, VOICE_FEATURES, VOICE_SECTION } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

export function VoiceCalling() {
  return (
    <Section
      id="voice"
      eyebrow={VOICE_SECTION.eyebrow}
      title={VOICE_SECTION.title}
      lead={VOICE_SECTION.body}
      aside={<ServiceLink service="voice">{VOICE_SECTION.cta}</ServiceLink>}
    >
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <ul className="grid gap-6">
          {VOICE_AGENTS.map(({ name, icon, body }) => {
            const Icon = resolveIcon(icon);
            return (
              <li key={name} className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-heading">{name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <VoiceCall />
      </div>
      <ServiceDetails title="Voice features and integrations">
        <CheckList items={VOICE_FEATURES} className="grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3" />
      </ServiceDetails>
    </Section>
  );
}
