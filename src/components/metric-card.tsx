"use client";

import * as React from "react";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  delta,
  deltaDirection,
  deltaPositive = true,
  icon: Icon,
  hint,
  className,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: "up" | "down";
  /** Whether the delta direction is good news (colors it green vs amber). */
  deltaPositive?: boolean;
  icon?: LucideIcon;
  hint?: string;
  className?: string;
}) {
  const DeltaIcon = deltaDirection === "down" ? TrendingDown : TrendingUp;
  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {label}
        </p>
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
        )}
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{value}</p>
      {delta && (
        <p
          className={cn(
            "mt-1 flex items-center gap-1 text-xs font-medium",
            deltaPositive ? "text-success-700" : "text-warn-700"
          )}
        >
          <DeltaIcon className="h-3.5 w-3.5" aria-hidden />
          {delta}
        </p>
      )}
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </Card>
  );
}
