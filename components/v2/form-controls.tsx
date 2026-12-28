"use client";

// Declared explicitly even though it is redundant today. `ChoiceGroup` attaches
// an `onChange`, so this module can only ever live in the client bundle — it
// works right now purely because its single importer (`project-form.tsx`) is a
// client component and pulls it in transitively. These are generic form
// primitives, so the first server component that imports `Field` or `TextField`
// would turn that implicit arrangement into a build error. Same convention as
// reveal.tsx / faq.tsx / video-frame.tsx.
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * V2 form controls — "Paper & Press".
 *
 * Inputs are drawn as wells: a 2px ink border on flat paper, radius 0, no
 * inner shadow. Focus is the only decorated state — the field gains the hard
 * offset shadow, so it reads as having popped forward. Invalid fields swap the
 * border to the accent rather than adding a second colour to the palette.
 */

const controlBase = [
  "w-full border-2 border-vb-ink bg-vb-paper px-3.5 py-3",
  // Size is inherited (preflight gives form controls `font: inherit`), so only
  // family and colour are set here.
  "font-sans text-vb-ink placeholder:text-vb-muted",
  "outline-none transition-shadow duration-[var(--vb-dur-fast)] ease-vb-snap",
  "focus:shadow-vb-xs focus-visible:outline-none",
  "aria-[invalid=true]:border-vb-accent",
  "disabled:opacity-50",
].join(" ");

export const TextField = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function TextField({ className, ...props }, ref) {
  return <input ref={ref} className={cn(controlBase, className)} {...props} />;
});

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function TextArea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(controlBase, "resize-y", className)}
      {...props}
    />
  );
});

export function FieldLabel({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="vb-label mb-2 flex items-baseline gap-2">
      <span className="text-vb-ink">{children}</span>
      {optional ? <span className="normal-case">optional</span> : null}
    </label>
  );
}

/** Label + control + inline error, wired together for screen readers. */
/**
 * Shared look for validation text, exported because there are two of them in
 * two different elements: the per-field `<p>` below, and the form-level
 * `<span>` inside `ProjectForm`'s live region. They were the same literal
 * class string in both files, which is exactly how one of them drifts.
 */
export const formErrorClass =
  "vb-meta uppercase tracking-[0.08em] text-vb-accent";

export function Field({
  id,
  label,
  error,
  optional = false,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} optional={optional}>
        {label}
      </FieldLabel>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className={cn("mt-2", formErrorClass)}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Radio group rendered as pressable chips. A native radio input stays in the
 * DOM for keyboard and form semantics; the visible chip is its label.
 */
export function ChoiceGroup({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <fieldset>
      <legend className="vb-label mb-2 text-vb-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const id = `${name}-${option.replace(/\s+/g, "-").toLowerCase()}`;
          const selected = value === option;
          return (
            <span key={option} className="contents">
              <input
                type="radio"
                id={id}
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={cn(
                  // py-3.5 keeps the chip at ~44px — it is the only tap target
                  // in this group, since the radio itself is sr-only.
                  "vb-press cursor-pointer border-2 border-vb-ink px-3.5 py-3.5",
                  "font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em]",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-vb-accent",
                  selected
                    ? "bg-vb-ink text-vb-on-ink shadow-vb-xs"
                    : "bg-vb-paper text-vb-ink shadow-none hover:bg-vb-paper-2",
                )}
              >
                {option}
              </label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}
