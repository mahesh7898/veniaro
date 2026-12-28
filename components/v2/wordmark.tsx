import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * V2 wordmark — purely typographic.
 *
 * The brief's test is that the design should still read as Veniaro with the
 * logo removed, so the mark itself stays deliberately plain: the display
 * grotesk set tight, preceded by a solid ink square that snaps to the accent
 * on hover. No image request, no layout shift, scales with type.
 */
export function Wordmark({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Veniaro — home"
      className={cn(
        "group/mark inline-flex items-center gap-2.5 font-vb-display text-[1.05rem] font-bold uppercase leading-none tracking-[-0.03em] text-vb-ink",
        className,
      )}
    >
      <span
        aria-hidden
        className="size-[11px] shrink-0 bg-vb-ink transition-colors duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/mark:bg-vb-accent"
      />
      Veniaro
    </Link>
  );
}
