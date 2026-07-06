"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { UserRound, Camera } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { OnboardingHeader } from "@/components/onboarding/stepper";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfileSetupPage() {
  const router = useRouter();
  return (
    <>
      <OnboardingHeader step={2} />
      <HeroReveal>
        <div className="mb-8 text-center">
          <div className="relative mx-auto mb-5 h-24 w-24">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100">
              <UserRound className="h-12 w-12 text-brand-700" aria-hidden />
            </div>
            <button
              type="button"
              aria-label="Upload photo"
              className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-white shadow-soft transition-transform hover:scale-105"
            >
              <Camera className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <h1 className="mb-1 text-2xl font-bold text-ink">Set up your profile</h1>
          <p className="text-ink-muted">
            This helps staff greet you and match your records.
          </p>
        </div>
      </HeroReveal>

      <form
        className="flex flex-1 flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/onboarding/notifications");
        }}
      >
        <HeroReveal delay={0.1}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="first">First name</Label>
              <Input id="first" placeholder="Jordan" required className="h-14" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="last">Last name</Label>
              <Input id="last" placeholder="Rivera" required className="h-14" />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.15}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Mobile number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              required
              className="h-14"
            />
            <p className="text-xs text-ink-muted">
              Used for queue alerts and appointment reminders.
            </p>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.2}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="dob">Date of birth (optional)</Label>
            <Input id="dob" type="date" className="h-14" />
          </div>
        </HeroReveal>

        <div className="mt-auto flex flex-col gap-2 pb-4 pt-6">
          <HeroReveal delay={0.25}>
            <Button type="submit" size="lg" className="w-full">
              Continue
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="mt-2 w-full"
              onClick={() => router.push("/onboarding/notifications")}
            >
              Skip for now
            </Button>
          </HeroReveal>
        </div>
      </form>
    </>
  );
}
