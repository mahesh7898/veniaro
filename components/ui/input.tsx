import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "w-full rounded-md border border-border bg-surface-2 px-4 py-3 text-[0.95rem] text-heading placeholder:text-muted/70 transition-colors focus-visible:border-violet/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/25",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full resize-y rounded-md border border-border bg-surface-2 px-4 py-3 text-[0.95rem] text-heading placeholder:text-muted/70 transition-colors focus-visible:border-violet/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/25",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-2 block font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted", className)}
      {...props}
    />
  );
}
