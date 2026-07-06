import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-800 text-white hover:bg-brand-900 hover:-translate-y-px hover:shadow-elevated",
        secondary:
          "border-[1.5px] border-brand-800 text-brand-800 bg-transparent hover:bg-brand-50 hover:-translate-y-px",
        ghost: "text-brand-800 hover:bg-brand-50",
        outline:
          "border border-app-border bg-white text-ink hover:bg-brand-50 hover:border-brand-300",
        success: "bg-success-700 text-white hover:bg-success-800",
        danger: "bg-danger-600 text-white hover:bg-danger-700",
        inverse: "bg-white text-brand-950 hover:bg-white/90",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-lg",
        md: "h-11 px-6 text-sm rounded-xl",
        lg: "h-14 px-8 text-base rounded-xl",
        pill: "h-11 px-6 text-sm rounded-full",
        "pill-lg": "h-13 px-8 py-3.5 text-base rounded-full",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
