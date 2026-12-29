import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Native disclosure keeps lengthy service lists accessible without JavaScript. */
export function ServiceDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group mt-8 rounded-md border border-border bg-surface px-5 open:pb-6 sm:px-7">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-heading hover:text-violet-300 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-5 shrink-0 text-violet-bright transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      {children}
    </details>
  );
}
