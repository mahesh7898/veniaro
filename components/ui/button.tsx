import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-[0.9rem] font-medium tracking-[-0.01em] transition-all duration-[var(--vn-dur-micro)] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-2 focus-visible:ring-violet-bright active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "vn-border-beam rounded-full bg-[image:var(--vn-grad-brand)] px-[22px] py-3 text-white shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(139,92,246,0.8)] hover:brightness-110",
        outline:
          "vn-border-glow rounded-full border border-border bg-white/[0.02] px-[22px] py-3 text-foreground hover:-translate-y-0.5 hover:bg-white/[0.06] hover:text-heading",
        ghost:
          "px-0 py-3 text-foreground underline decoration-white/20 decoration-1 underline-offset-[6px] transition-colors hover:text-heading hover:decoration-violet-bright",
      },
      size: {
        default: "",
        lg: "text-[0.98rem] px-7 py-4",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

const Arrow = () => (
  <ArrowUpRight
    aria-hidden
    className="size-4 transition-transform duration-[var(--vn-dur-micro)] ease-vn group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
  />
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Show the trailing ↗ arrow that nudges on hover. */
  arrow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, arrow = false, children, ...props },
    ref,
  ) => {
    const classes = cn(buttonVariants({ variant, size }), "group", className);

    // Radix Slot requires exactly one child element. When asChild + arrow,
    // clone the child so the arrow lives *inside* it (valid single child).
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ children?: React.ReactNode }>;
      return (
        <Slot ref={ref} className={classes} data-cursor="hover" {...props}>
          {React.cloneElement(child, undefined, (
            <>
              {child.props.children}
              {arrow && <Arrow />}
            </>
          ))}
        </Slot>
      );
    }

    return (
      <button ref={ref} className={classes} data-cursor="hover" {...props}>
        {children}
        {arrow && <Arrow />}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
