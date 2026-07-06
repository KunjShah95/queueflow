"use client";

import * as React from "react";
import { Sparkles, ChevronDown, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Confidence chip: shows model confidence as a labelled pill. */
export function ConfidenceChip({ value }: { value: number }) {
  const tone =
    value >= 85
      ? "bg-success-50 text-success-700 border-success-100"
      : value >= 60
        ? "bg-warn-50 text-warn-700 border-warn-100"
        : "bg-danger-50 text-danger-700 border-danger-100";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
        tone
      )}
    >
      {value}% confidence
    </span>
  );
}

/**
 * Embedded AI recommendation: what / why / confidence / accept-reject.
 * Renders as a workflow card, never a chat bubble.
 */
export function AiCard({
  title,
  recommendation,
  rationale,
  confidence,
  onAcceptLabel = "Apply",
  className,
}: {
  title: string;
  recommendation: string;
  rationale: string;
  confidence: number;
  onAcceptLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [state, setState] = React.useState<"idle" | "accepted" | "dismissed">("idle");

  if (state === "dismissed") return null;

  return (
    <div
      className={cn(
        "rounded-2xl border border-brand-100 bg-brand-50/60 p-5",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white">
          <Sparkles className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-ink">{title}</h3>
            <ConfidenceChip value={confidence} />
          </div>
          <p className="mt-1 text-sm text-ink">{recommendation}</p>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:text-brand-900"
            aria-expanded={open}
          >
            Why this recommendation
            <ChevronDown
              className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
              aria-hidden
            />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden text-xs leading-relaxed text-ink-muted"
              >
                {rationale}
              </motion.p>
            )}
          </AnimatePresence>
          {state === "accepted" ? (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-success-700">
              <Check className="h-4 w-4" aria-hidden /> Applied
            </p>
          ) : (
            <div className="mt-3 flex gap-2">
              <Button size="sm" onClick={() => setState("accepted")}>
                <Check className="h-4 w-4" /> {onAcceptLabel}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setState("dismissed")}
              >
                <X className="h-4 w-4" /> Dismiss
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
