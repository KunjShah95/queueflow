import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  CalendarPlus,
  Hourglass,
  Ticket,
  Landmark,
  FileText,
  Headset,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { HeroReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Your QueueFlow dashboard. Track queue position, manage appointments, and discover services near you.",
};

const activity = [
  { icon: Landmark, title: "Consultation", meta: "Central Branch • Oct 12" },
  { icon: FileText, title: "Document Renewal", meta: "Northside Branch • Sep 28" },
  { icon: Headset, title: "Support Ticket", meta: "Online • Sep 15" },
];

export default function CustomerHomePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <HeroReveal>
        <div className="mb-6">
          <p className="text-sm text-ink-muted">Good morning,</p>
          <h1 className="text-2xl font-bold text-ink">Jordan Rivera</h1>
        </div>
      </HeroReveal>

      {/* Current status */}
      <HeroReveal delay={0.08}>
        <Card className="mb-6 overflow-hidden">
          <div className="border-l-4 border-success-600 p-5">
            <div className="mb-3 flex items-center justify-between">
              <Badge variant="live">
                <LiveDot />
                In queue now
              </Badge>
              <span className="flex items-center gap-1 text-sm text-ink-muted">
                <Clock className="h-4 w-4" aria-hidden /> Est. 14:15
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-4xl font-extrabold tracking-tight text-brand-900">
                  3rd in line
                </p>
                <p className="mt-1 text-ink-muted">
                  General Consultation · City Health Clinic
                </p>
              </div>
              <Link
                href="/customer/queue"
                className="rounded-lg bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
              >
                Track live
              </Link>
            </div>
          </div>
        </Card>
      </HeroReveal>

      {/* AI insight */}
      <HeroReveal delay={0.16}>
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50/70 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white">
            <Sparkles className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-ink">Smart suggestion</h3>
            <p className="text-sm text-ink-muted">
              Best time to visit Central Branch is tomorrow at 10:00 AM for
              minimum wait.
            </p>
          </div>
        </div>
      </HeroReveal>

      {/* Quick actions */}
      <HeroReveal delay={0.24}>
        <section className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-ink">Quick actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/customer/book"
              className="col-span-2 flex min-h-[72px] items-center justify-between rounded-xl bg-brand-800 p-4 text-white shadow-soft transition-colors hover:bg-brand-900"
            >
              <span className="flex flex-col items-start">
                <span className="text-lg font-semibold">Book appointment</span>
                <span className="text-sm text-brand-200">Schedule a new visit</span>
              </span>
              <CalendarPlus className="h-8 w-8 opacity-90" aria-hidden />
            </Link>
            <Link
              href="/customer/queue"
              className="flex min-h-[100px] flex-col items-start gap-3 rounded-xl border border-app-border bg-white p-4 shadow-soft transition-colors hover:bg-brand-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Hourglass className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-left text-sm font-semibold text-ink">
                Join live
                <br />
                queue
              </span>
            </Link>
            <Link
              href="/customer/schedule"
              className="flex min-h-[100px] flex-col items-start gap-3 rounded-xl border border-app-border bg-white p-4 shadow-soft transition-colors hover:bg-brand-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Ticket className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-left text-sm font-semibold text-ink">
                My
                <br />
                tickets
              </span>
            </Link>
          </div>
        </section>
      </HeroReveal>

      {/* Recent activity */}
      <HeroReveal delay={0.32}>
        <section>
          <h2 className="mb-3 text-lg font-semibold text-ink">Recent activity</h2>
          <div className="flex flex-col gap-1">
            {activity.map((a) => (
              <Link
                key={a.title}
                href="/customer/schedule"
                className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-white"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-app-border/60 text-ink-muted">
                  <a.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="flex-grow">
                  <span className="block text-sm font-semibold text-ink">
                    {a.title}
                  </span>
                  <span className="block text-xs text-ink-muted">{a.meta}</span>
                </span>
                <ChevronRight className="h-5 w-5 text-ink-muted" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      </HeroReveal>
    </div>
  );
}
