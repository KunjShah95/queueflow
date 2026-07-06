"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Mail, ArrowRight } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/auth/password-input";

const industries = [
  "Clinic / Hospital",
  "Dental practice",
  "Salon & spa",
  "Consulting",
  "Gym & fitness",
  "Repair center",
  "Coaching institute",
  "Other services",
];

export default function CreateAccountPage() {
  const router = useRouter();
  return (
    <div className="w-full max-w-lg">
      <HeroReveal>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-brand-50">
            <Building2 className="h-8 w-8 text-brand-700" aria-hidden />
          </div>
          <h1 className="mb-1 text-2xl font-bold text-ink">
            Set up your organization
          </h1>
          <p className="text-ink-muted">
            Create the workspace your team and customers will use.
          </p>
        </div>
      </HeroReveal>

      <form
        className="flex flex-col gap-5 rounded-2xl border border-border-warm bg-white p-6 shadow-soft sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/onboarding/profile");
        }}
      >
        <HeroReveal delay={0.1}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="org">Organization name</Label>
            <Input id="org" placeholder="Riverside Medical Group" required />
          </div>
        </HeroReveal>

        <HeroReveal delay={0.15}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="industry">Industry</Label>
            <select
              id="industry"
              required
              defaultValue=""
              className="flex h-12 w-full rounded-lg border border-app-border bg-white px-4 text-sm text-ink transition-colors focus-visible:border-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-100"
            >
              <option value="" disabled>
                Select your industry
              </option>
              {industries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.2}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="branches">Number of branches</Label>
              <Input id="branches" type="number" min={1} defaultValue={1} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="team">Team size</Label>
              <Input id="team" type="number" min={1} placeholder="e.g. 12" />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.25}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Work email</Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
                aria-hidden
              />
              <Input
                id="email"
                type="email"
                placeholder="owner@business.com"
                required
                className="pl-11"
              />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.3}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <PasswordInput id="password" placeholder="8+ characters" />
          </div>
        </HeroReveal>

        <HeroReveal delay={0.35}>
          <Button type="submit" size="lg" className="w-full">
            Create organization <ArrowRight className="h-5 w-5" aria-hidden />
          </Button>
          <p className="mt-3 text-center text-xs text-ink-muted">
            14-day free trial · No credit card required
          </p>
        </HeroReveal>
      </form>

      <HeroReveal delay={0.4}>
        <p className="mt-6 text-center text-sm text-ink-muted">
          Already using QueueFlow?{" "}
          <Link
            href="/auth/portal"
            className="font-medium text-brand-700 hover:text-brand-900"
          >
            Sign in to the portal
          </Link>
        </p>
      </HeroReveal>
    </div>
  );
}
