import Link from "next/link";
import { Button } from "@/components/v2/button";
import { ChatTrigger } from "@/components/v2/chat-trigger";
import { Container, Section } from "@/components/v2/layout-primitives";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import { SITE_CTA } from "@/constants/nav";

/**
 * Closing CTA band.
 *
 * A full-bleed ink panel, so every page ends on the same beat. `.vb-inverse`
 * re-points the tokens rather than restyling anything, which is why the
 * buttons inside need no dark-mode variants of their own.
 *
 * The secondary action is optional and defaults to nothing: a page with one
 * clear next step converts better than one offering two equal choices. It can
 * be a link, or `{ chat: true }` to open Veniaro AI in place — the latter keeps
 * the visitor on the page, so it suits the homepage, where the alternative to
 * committing is asking a question rather than reading another page.
 */
export function CtaBand({
  label = "Next step",
  heading = "What should we build?",
  body,
  secondary,
}: {
  label?: string;
  heading?: string;
  body?: string;
  secondary?:
    | { label: string; href: string; chat?: never }
    | { label: string; chat: true; href?: never };
}) {
  return (
    <Section tone="ink" divided>
      <Container>
        <SectionLabel className="text-vb-muted">{label}</SectionLabel>
        <Heading level="h2" as="h2" className="mt-6 max-w-[24ch]">
          {heading}
        </Heading>
        {body ? <Lead className="mt-6 max-w-[58ch]">{body}</Lead> : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button asChild variant="secondary" size="lg" arrow>
            <Link href={SITE_CTA.href}>{SITE_CTA.label}</Link>
          </Button>
          {secondary?.chat ? (
            <ChatTrigger label={secondary.label} />
          ) : secondary ? (
            <Button asChild variant="quiet" size="lg" arrow>
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
