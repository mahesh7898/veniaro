"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/v2/button";
import { Container } from "@/components/v2/layout-primitives";
import { Heading, Lead, SectionLabel } from "@/components/v2/type";
import { Wordmark } from "@/components/v2/wordmark";
import { SITE } from "@/constants/site";

/**
 * Root error boundary, in V2 chrome. Must be a Client Component.
 *
 * Same reasoning as `app/not-found.tsx`: it renders outside both route groups,
 * so it carries its own `.vb-root` scope and minimal chrome rather than the
 * site layout. `reset()` re-renders the failed segment, which is worth trying
 * before a reload because a transient fetch failure is the common case.
 *
 * `error.digest` is shown when present. It is the only thing that ties what the
 * visitor saw to a server log line, so it is worth surfacing even though it
 * means nothing to them — and no other part of the error is exposed, since
 * message text can leak internals.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error to the console (and any attached monitoring).
    console.error(error);
  }, [error]);

  return (
    <div className="vb-root flex min-h-dvh flex-col bg-vb-paper">
      <header className="border-b-2 border-vb-ink">
        <Container className="flex h-16 items-center md:h-[72px]">
          <Wordmark />
        </Container>
      </header>

      <main id="main" className="flex flex-1 items-center py-[var(--vb-block)]">
        <Container>
          <SectionLabel>Error</SectionLabel>
          <Heading level="h1" as="h1" className="mt-5 max-w-[24ch]">
            Something on our side failed.
          </Heading>
          <Lead className="mt-6 max-w-[52ch]">
            This page did not finish rendering. Trying again often works, because
            the usual cause is a request that timed out rather than anything
            wrong with the page itself.
          </Lead>

          {error.digest ? (
            <p className="vb-meta mt-8 inline-block border-2 border-vb-ink bg-vb-paper-2 px-4 py-3 uppercase tracking-[0.14em] text-vb-muted">
              Reference {error.digest}
            </p>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={reset}>
              Try again
            </Button>
            <Button asChild variant="quiet" size="lg">
              <Link href="/">Back to home</Link>
            </Button>
          </div>

          <p className="mt-10 max-w-[52ch] text-vb-small text-vb-body">
            If it keeps happening, tell us what you were doing at{" "}
            <a className="vb-link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            {error.digest ? " and quote the reference above." : "."}
          </p>
        </Container>
      </main>
    </div>
  );
}
