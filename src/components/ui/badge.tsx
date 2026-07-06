"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        brand: "bg-brand-50 text-brand-700 border border-brand-100",
        live: "bg-success-50 text-success-700 border border-success-100",
        warn: "bg-warn-50 text-warn-700 border border-warn-100",
        danger: "bg-danger-50 text-danger-700 border border-danger-100",
        neutral: "bg-app-bg text-ink-muted border border-app-border",
        solid: "bg-brand-800 text-white",
        "solid-success": "bg-success-700 text-white",
      },
    },
    defaultVariants: {
      variant: "brand",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/** Pulsing status dot used inside live badges. */
function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex h-2 w-2", className)}>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

export { Badge, badgeVariants, LiveDot };
