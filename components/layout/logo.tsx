import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/#top"
      className={cn("flex items-center gap-2 text-[1.42rem] font-semibold tracking-[-0.05em] text-heading", className)}
      aria-label="Veniaro home"
    >
      <Image src={SITE.logo} alt="" width={38} height={38} priority className="rounded-lg mix-blend-screen" />
      {SITE.name}
    </Link>
  );
}
