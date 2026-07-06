"use client";

import * as React from "react";
import Link from "next/link";
import { Hourglass, CalendarCheck2, BellRing, MapPin } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

export default function WelcomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroReveal>
        <div className="flex items-center justify-center gap-2 pb-4 pt-10">
          <Hourglass className="h-9 w-9 text-brand-800" aria-hidden />
          <h1 className="font-display text-4xl tracking-tight text-brand-900">
            QueueFlow
          </h1>
        </div>
      </HeroReveal>

      <HeroReveal delay={0.15} className="flex flex-1 flex-col justify-center py-6">
        <div className="relative overflow-hidden rounded-2xl border border-border-warm bg-white p-8 shadow-soft">
          <div className="grid gap-4">
            {[
              {
                icon: CalendarCheck2,
                title: "Book in seconds",
                body: "Pick a service, see live availability, done.",
              },
              {
                icon: Hourglass,
                title: "Wait anywhere",
                body: "Join the queue remotely and track your position live.",
              },
              {
                icon: BellRing,
                title: "Never miss a turn",
                body: "Smart alerts tell you exactly when to head in.",
              },
              {
                icon: MapPin,
                title: "Find the fastest branch",
                body: "AI routes you to the shortest wait nearby.",
              },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                  <f.icon className="h-5 w-5 text-brand-700" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold text-ink">{f.title}</p>
                  <p className="text-sm text-ink-muted">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </HeroReveal>

      <HeroReveal delay={0.3}>
        <div className="pb-6 text-center">
          <h2 className="mb-2 text-2xl font-bold text-ink">
            Queue smarter,
            <br />
            wait less.
          </h2>
          <p className="text-ink-muted">
            Experience calm, predictable progress. Join the queue remotely and
            arrive exactly when you&apos;re needed.
          </p>
        </div>
      </HeroReveal>

      <HeroReveal delay={0.4}>
        <div className="flex flex-col gap-3 pb-6">
          <Button asChild size="lg" className="w-full">
            <Link href="/onboarding/profile">Get started</Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full">
            <Link href="/auth/login">Sign in</Link>
          </Button>
        </div>
      </HeroReveal>
    </div>
  );
}
