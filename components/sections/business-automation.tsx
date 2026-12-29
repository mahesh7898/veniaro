import { Section } from "@/components/primitives/section";
import { ServiceDetails } from "@/components/primitives/service-details";
import { ServiceLink } from "@/components/forms/service-interest";
import { AutomationFlow } from "@/components/sections/automation-flow";
import { BIZ_SECTION, BIZ_SOLUTIONS } from "@/constants/content";
import { resolveIcon } from "@/lib/icons";

export function BusinessAutomation() {
  return (
    <Section
      id="automation"
      eyebrow={BIZ_SECTION.eyebrow}
      title={BIZ_SECTION.title}
      lead={BIZ_SECTION.body}
      aside={<ServiceLink service="automation">Discuss automation</ServiceLink>}
    >
      <AutomationFlow />
      <ServiceDetails title="Explore workflows and integrations">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BIZ_SOLUTIONS.map(({ icon, title }) => {
            const Icon = resolveIcon(icon);
            return (
              <li key={title} className="flex items-center gap-3 text-sm">
                <Icon aria-hidden className="size-5 text-cyan" />
                {title}
              </li>
            );
          })}
        </ul>
      </ServiceDetails>
    </Section>
  );
}
