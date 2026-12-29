"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Button } from "@/components/ui/button";

/** Route-segment error boundary. Must be a Client Component. */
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
    <section className="relative flex min-h-[70vh] items-center py-[var(--vn-section-y)]">
      <div
        aria-hidden
        className="vn-glow absolute left-1/2 top-1/3 size-[32rem] -translate-x-1/2 opacity-60"
      />
      <Container className="relative text-center">
        <Eyebrow plain className="text-violet-bright">
          Something broke
        </Eyebrow>
        <h1 className="vn-h2 mt-4">An unexpected error occurred.</h1>
        <p className="vn-lead mx-auto mt-5 max-w-md">
          Our end hit a snag rendering this page. You can try again, or head back
          home.
        </p>
        {error.digest && (
          <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-faint">
            Ref: {error.digest}
          </p>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button variant="primary" size="lg" onClick={reset}>
            Try again
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
