"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function OnboardingHeader({
  step,
  total = 3,
}: {
  step: number;
  total?: number;
}) {
  const router = useRouter();
  return (
    <header className="mx-auto flex w-full max-w-sm flex-col items-center pb-8 pt-4">
      <div className="mb-3 flex w-full items-center justify-between">
        <button
          type="button"
          aria-label="Go back"
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brand-800 transition-colors hover:bg-brand-50"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </button>
        <span className="text-sm font-semibold text-ink-muted">
          Step {step} of {total}
        </span>
        <div className="w-10" />
      </div>
      <Progress value={(step / total) * 100} className="w-full" />
    </header>
  );
}
