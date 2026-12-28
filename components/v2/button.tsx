import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * V2 button — "Paper & Press".
 *
 * The interaction is the whole idea: a bordered block with a hard offset
 * shadow that lifts on hover and drives flush on press, like a physical key.
 * Radius is 0, there is no gradient, and no glow. Transform + box-shadow only,
 * so it stays on the compositor.
 *
 * `.vb-press` supplies the lift/press behaviour; each variant only decides its
 * fill, its border and the colour of its shadow. Because the shadow tokens
 * reference `--vb-ink`, every variant flips correctly inside `.vb-inverse`.
 */
const buttonVariants = cva(
  [
    "vb-press group/btn inline-flex items-center justify-center gap-2.5",
    "whitespace-nowrap border-2 border-vb-ink font-vb-display font-semibold uppercase",
    "tracking-[0.02em] leading-none select-none",
    "disabled:pointer-events-none disabled:opacity-45",
    // Reset the press transform when disabled so it can't appear interactive.
    "disabled:translate-x-0 disabled:translate-y-0",
  ],
  {
    variants: {
      variant: {
        /** Ink block with an accent shadow. One per view. */
        primary:
          "bg-vb-ink text-vb-on-ink shadow-vb-accent hover:bg-vb-ink-2",
        /** Paper block with an ink shadow. The workhorse. */
        secondary: "bg-vb-paper text-vb-ink shadow-vb-sm hover:bg-vb-paper-2",
        /** Electric accent fill. Reserved for product/live moments. */
        accent:
          "bg-vb-accent text-vb-on-accent shadow-vb-sm hover:bg-vb-accent-deep",
        /** Border only, no shadow — dense toolbars and card footers. */
        quiet:
          "bg-transparent text-vb-ink shadow-none hover:bg-vb-ink hover:text-vb-on-ink hover:shadow-none",
      },
      size: {
        // `min-h-11` (44px, border-box) rather than more padding: at 11.2px with
        // `leading-none`, `py-2.5` and two 2px borders the box measured ~35px,
        // and the only `sm` call site is the header CTA — which is visible from
        // 640px up, i.e. on touch tablets. 44px is the WCAG 2.5.5 target size;
        // the header bar is a fixed 64/72px, so it costs no layout.
        sm: "min-h-11 px-3.5 py-2.5 text-[0.7rem] tracking-[0.08em]",
        md: "px-5 py-3.5 text-[0.8rem]",
        lg: "px-7 py-4.5 text-[0.92rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/**
 * Trailing arrow. A glyph rather than an icon component: it renders at the
 * display font's weight, which keeps it optically matched to the label in a
 * way a stroked SVG never is.
 */
const Arrow = () => (
  <span
    aria-hidden
    className="inline-block transition-transform duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/btn:translate-x-1"
  >
    &rarr;
  </span>
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element instead of a <button> — e.g. a next/link <Link>. */
  asChild?: boolean;
  /** Append the trailing arrow that slides on hover. */
  arrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant, size, asChild = false, arrow = false, children, ...props },
    ref,
  ) {
    const classes = cn(buttonVariants({ variant, size }), className);

    // Radix Slot accepts exactly one child, so when composing with a link we
    // clone that child and inject the arrow inside it.
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ children?: React.ReactNode }>;
      return (
        <Slot ref={ref} className={classes} {...props}>
          {React.cloneElement(
            child,
            undefined,
            <>
              {child.props.children}
              {arrow ? <Arrow /> : null}
            </>,
          )}
        </Slot>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
        {arrow ? <Arrow /> : null}
      </button>
    );
  },
);

export { buttonVariants };
