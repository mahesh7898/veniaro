import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark: a gradient aperture mark + tight display logotype. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="#top"
      className={cn(
        "group inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.02em] text-heading",
        className,
      )}
      aria-label="Veniaro home"
      data-cursor="hover"
    >
      <span
        aria-hidden
        className="grid size-6 place-items-center rounded-[7px] bg-[image:var(--vn-grad-brand)] shadow-[0_4px_16px_-4px_rgba(139,92,246,0.6)] transition-transform duration-[var(--vn-dur-std)] ease-vn group-hover:rotate-[-8deg]"
      >
        <span className="size-2 rounded-full bg-white/90" />
      </span>
      Veniaro
    </Link>
  );
}
