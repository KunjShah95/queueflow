"use client";

import * as React from "react";
import {
  QrCode,
  BellRing,
  Clock,
  Check,
  UserRound,
  DoorOpen,
} from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Badge, LiveDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useQueuePosition } from "@/lib/api/data";

function buildJourney(pos: number, total: number) {
  return [
    {
      title: "Checked in remotely",
      meta: "joined from mobile",
      state: "done" as const,
      icon: Check,
    },
    {
      title: "In the queue",
      meta: `Position ${pos} of ${total} · moving steadily`,
      state: "current" as const,
      icon: Clock,
    },
    {
      title: "Called to counter",
      meta: "We'll notify you 5 minutes before",
      state: "todo" as const,
      icon: BellRing,
    },
    {
      title: "Service in progress",
      meta: "Room 4 · Dr. Sarah",
      state: "todo" as const,
      icon: DoorOpen,
    },
  ]
}

export default function LiveQueuePage() {
  const qp = useQueuePosition()
  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <div className="flex-1 lg:flex lg:flex-col lg:gap-8">
        {/* Hero */}
        <HeroReveal>
          <section className="mb-8 text-center lg:mb-0 lg:flex lg:items-center lg:justify-between lg:rounded-2xl lg:border lg:border-app-border lg:bg-white lg:p-12 lg:text-left lg:shadow-soft">
            <div>
              <Badge variant="live" className="mb-6 lg:mb-8">
                <LiveDot />
                <span className="uppercase tracking-wider">Live updates active</span>
              </Badge>
              <h1 className="mb-2 text-5xl font-bold tracking-tight text-brand-900 lg:text-6xl">
                {qp.position === 1 ? "1st" : qp.position === 2 ? "2nd" : qp.position === 3 ? "3rd" : `${qp.position}th`} in line
              </h1>
              <p className="text-lg text-ink-muted lg:text-2xl">
                General Consultation
              </p>
            </div>
            <div className="mt-8 hidden w-64 flex-col gap-4 lg:flex">
              <Button size="lg" className="w-full">
                <QrCode className="h-5 w-5" /> Check-in via QR
              </Button>
              <Button variant="secondary" size="lg" className="w-full">
                <BellRing className="h-5 w-5" /> Notify if I step away
              </Button>
            </div>
          </section>
        </HeroReveal>

        {/* Stats */}
        <HeroReveal delay={0.1}>
          <section className="mb-8 grid grid-cols-2 gap-4 lg:mb-0 lg:gap-8">
            <Card className="flex flex-col items-center justify-center p-4 text-center lg:flex-row lg:justify-start lg:gap-6 lg:p-8 lg:text-left">
              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 lg:mb-0 lg:h-16 lg:w-16">
                <Clock className="h-7 w-7 text-brand-700" aria-hidden />
              </span>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Estimated start
                </p>
                <p className="text-2xl font-bold text-ink lg:text-4xl">{qp.estimatedStart}</p>
              </div>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center lg:flex-row lg:justify-start lg:gap-6 lg:p-8 lg:text-left">
              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-success-50 lg:mb-0 lg:h-16 lg:w-16">
                <UserRound className="h-7 w-7 text-success-700" aria-hidden />
              </span>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Staff assigned
                </p>
                <p className="text-xl font-semibold text-ink lg:text-3xl">
                  Dr. Sarah
                </p>
              </div>
            </Card>
          </section>
        </HeroReveal>

        {/* Journey timeline */}
        <HeroReveal delay={0.2}>
          <Card className="mb-8 p-6 lg:mb-0 lg:p-10">
            <h2 className="mb-6 text-lg font-semibold text-ink lg:mb-10 lg:text-2xl">
              Journey status
            </h2>
            <ol className="relative">
              <div
                className="absolute bottom-6 left-[19px] top-2 w-0.5 bg-app-border"
                aria-hidden
              />
              <div
                className="absolute left-[19px] top-2 h-[38%] w-0.5 bg-success-600"
                aria-hidden
              />
              {buildJourney(qp.position, qp.total).map((step) => (
                <li key={step.title} className="relative z-10 mb-6 flex items-start last:mb-0">
                  <span
                    className={cn(
                      "mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-soft",
                      step.state === "done" && "bg-success-600 text-white",
                      step.state === "current" &&
                        "bg-brand-800 text-white ring-4 ring-brand-100",
                      step.state === "todo" &&
                        "border border-app-border bg-white text-ink-muted"
                    )}
                  >
                    <step.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="pt-1">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        step.state === "todo" ? "text-ink-muted" : "text-ink"
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="text-xs text-ink-muted">{step.meta}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </HeroReveal>
      </div>

      {/* Right rail / mobile actions */}
      <div className="lg:w-80">
        <HeroReveal delay={0.3}>
          <Card className="p-6">
            <h2 className="mb-4 text-lg font-semibold text-ink">While you wait</h2>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li className="flex gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-success-700" aria-hidden />
                You can leave the building — we&apos;ll hold your spot.
              </li>
              <li className="flex gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-success-700" aria-hidden />
                We&apos;ll ping you when you&apos;re 2 spots away.
              </li>
              <li className="flex gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-success-700" aria-hidden />
                Average service time today: 12 minutes.
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 lg:hidden">
              <Button size="lg" className="w-full">
                <QrCode className="h-5 w-5" /> Check-in via QR
              </Button>
              <Button variant="secondary" size="lg" className="w-full">
                <BellRing className="h-5 w-5" /> Notify if I step away
              </Button>
            </div>
            <Button variant="ghost" className="mt-4 w-full text-danger-600 hover:bg-danger-50">
              Leave queue
            </Button>
          </Card>
        </HeroReveal>
      </div>
    </div>
  );
}
