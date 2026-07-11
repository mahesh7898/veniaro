import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** Brand wordmark rendered from /public/logo/veniaro-logo.png.
 *  The PNG is 2000×2000; we size by height and let the width follow so
 *  it always renders crisply without reserving a fixed width. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="#top"
      className={cn(
        "group inline-flex items-center transition-transform duration-[var(--vn-dur-std)] ease-vn",
        className,
      )}
      aria-label="Veniaro home"
      data-cursor="hover"
    >
      <Image
        src="/logo/veniaro-logo.png"
        alt=""
        width={2000}
        height={2000}
        sizes="(min-width: 768px) 128px, 96px"
        className="h-8 w-auto md:h-9"
        priority
      />
    </Link>
  );
}
