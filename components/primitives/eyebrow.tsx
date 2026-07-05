import { cn } from "@/lib/utils";

/** Uppercase mono section label with a leading gradient tick. */
export function Eyebrow({
  children,
  className,
  plain = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Drop the leading tick (for tight/centered contexts). */
  plain?: boolean;
}) {
  return (
    <p className={cn("vn-eyebrow", !plain && "vn-eyebrow-tick", className)}>
      {children}
    </p>
  );
}
