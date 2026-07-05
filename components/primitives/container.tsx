import { createElement, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Centered max-width wrapper with the standard responsive gutter. */
export function Container({
  as = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return createElement(
    as,
    { className: cn("mx-auto w-full max-w-[var(--vn-container)] px-[var(--vn-gutter)]", className) },
    children,
  );
}
