import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center py-[var(--vn-section-y)]">
      <div
        aria-hidden
        className="vn-glow absolute left-1/2 top-1/3 size-[32rem] -translate-x-1/2 opacity-60"
      />
      <Container className="relative text-center">
        <p
          aria-hidden
          className="bg-[image:var(--vn-grad-text)] bg-clip-text font-display text-[clamp(5rem,18vw,11rem)] font-semibold leading-none tracking-[-0.03em] text-transparent"
        >
          404
        </p>
        <Eyebrow plain className="mt-6">Lost in space</Eyebrow>
        <h1 className="vn-h2 mt-4">This page slipped off the grid.</h1>
        <p className="vn-lead mx-auto mt-5 max-w-md">
          The link may be broken or the page moved. Let&rsquo;s get you back to
          familiar ground.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild variant="primary" arrow size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/#contact">Contact us</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
