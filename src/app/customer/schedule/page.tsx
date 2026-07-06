import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, CalendarPlus, RefreshCcw, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { HeroReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Today's Schedule",
  description:
    "View your upcoming appointments and scheduled services. Reschedule or cancel as needed.",
};

const appointments = [
  {
    time: "09:30",
    title: "Dental Cleaning",
    where: "Smile Dental Studio · Room 2",
    status: "Completed",
    tone: "neutral" as const,
    bar: "bg-app-border",
  },
  {
    time: "14:15",
    title: "General Consultation",
    where: "City Health Clinic · Dr. Sarah",
    status: "In queue — 3rd in line",
    tone: "live" as const,
    bar: "bg-success-600",
  },
  {
    time: "17:00",
    title: "Physio Follow-up",
    where: "Northside Wellness · Alex Kim",
    status: "Confirmed",
    tone: "brand" as const,
    bar: "bg-brand-600",
  },
];

export default function TodaySchedulePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <HeroReveal>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-ink">Today&apos;s schedule</h1>
            <p className="text-sm text-ink-muted">Monday, July 6</p>
          </div>
          <Link
            href="/customer/book"
            className="flex items-center gap-2 rounded-lg bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden /> New booking
          </Link>
        </div>
      </HeroReveal>

      <div className="flex flex-col gap-4">
        {appointments.map((a, i) => (
          <HeroReveal key={a.title} delay={0.08 * (i + 1)}>
            <Card className="relative overflow-hidden">
              <div className={cn("absolute bottom-0 left-0 top-0 w-1", a.bar)} />
              <div className="flex flex-col gap-3 p-5 pl-6 sm:flex-row sm:items-center">
                <div className="flex w-16 shrink-0 items-center gap-1.5 text-lg font-bold text-ink sm:flex-col sm:items-start sm:gap-0">
                  <Clock className="h-4 w-4 text-ink-muted sm:hidden" aria-hidden />
                  {a.time}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-ink">{a.title}</h2>
                  <p className="flex items-center gap-1 text-sm text-ink-muted">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                    {a.where}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={a.tone}>
                    {a.tone === "live" && <LiveDot />}
                    {a.status}
                  </Badge>
                </div>
              </div>
              {a.tone !== "neutral" && (
                <div className="flex gap-2 border-t border-app-border px-5 py-3 pl-6">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-lg border border-app-border px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-app-bg"
                  >
                    <RefreshCcw className="h-3.5 w-3.5" aria-hidden /> Reschedule
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-lg border border-app-border px-3 py-2 text-xs font-semibold text-danger-600 transition-colors hover:bg-danger-50"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden /> Cancel
                  </button>
                </div>
              )}
            </Card>
          </HeroReveal>
        ))}
      </div>

      <HeroReveal delay={0.4}>
        <p className="mt-8 text-center text-sm text-ink-muted">
          Need something else?{" "}
          <Link
            href="/customer/book"
            className="font-medium text-brand-700 hover:text-brand-900"
          >
            Browse services
          </Link>
        </p>
      </HeroReveal>
    </div>
  );
}
