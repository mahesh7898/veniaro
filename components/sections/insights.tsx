import { Check } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Card } from "@/components/primitives/card";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { INSIGHTS, INSIGHTS_SECTION } from "@/constants/content";

/** 3-up resource cards; one `feature` card carries the brand tint + ring. */
export function Insights() {
  return (
    <Section id="insights" eyebrow={INSIGHTS_SECTION.eyebrow} title={INSIGHTS_SECTION.title}>
      <Stagger className="grid gap-6 md:grid-cols-3">
        {INSIGHTS.map((insight) => {
          const isFeature = insight.kind === "feature";
          return (
            <StaggerItem key={insight.title} className="h-full">
              <Card
                variant={insight.kind}
                interactive
                className="flex h-full flex-col justify-between gap-6"
              >
                <div>
                  {insight.eyebrow && (
                    <span className="vn-eyebrow mb-4 inline-block">
                      {insight.eyebrow}
                    </span>
                  )}
                  <h3
                    className={`font-display text-xl font-semibold ${isFeature ? "vn-grad-text" : "text-heading"}`}
                  >
                    {insight.title}
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
                    {insight.body}
                  </p>

                  {insight.points && (
                    <ul className="mt-5 flex flex-col gap-2">
                      {insight.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 text-[0.85rem] text-foreground"
                        >
                          <Check className="size-3.5 shrink-0 text-violet-bright" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Button
                  asChild
                  variant={isFeature ? "primary" : "outline"}
                  arrow
                  className="self-start"
                >
                  <a href={insight.cta.href}>{insight.cta.label}</a>
                </Button>
              </Card>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
