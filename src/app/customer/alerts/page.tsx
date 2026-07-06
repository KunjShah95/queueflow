import type { Metadata } from "next";
import { BellRing, Clock, CalendarCheck2, Sparkles, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { HeroReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Alerts" };

const alerts = [
  {
    icon: BellRing,
    tone: "bg-success-50 text-success-700",
    title: "You're 3rd in line",
    body: "General Consultation at City Health Clinic. Estimated start 14:15.",
    time: "2 min ago",
    unread: true,
  },
  {
    icon: Clock,
    tone: "bg-warn-50 text-warn-700",
    title: "Slight delay at City Health Clinic",
    body: "Your estimated start moved from 14:05 to 14:15. We'll keep you posted.",
    time: "18 min ago",
    unread: true,
  },
  {
    icon: Sparkles,
    tone: "bg-brand-50 text-brand-700",
    title: "Smart suggestion",
    body: "Tomorrow 10:00 AM has the shortest wait for your usual service.",
    time: "1 h ago",
    unread: false,
  },
  {
    icon: CalendarCheck2,
    tone: "bg-brand-50 text-brand-700",
    title: "Booking confirmed",
    body: "Physio Follow-up today at 17:00 with Alex Kim, Northside Wellness.",
    time: "3 h ago",
    unread: false,
  },
];

export default function AlertsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <HeroReveal>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-ink">Alerts</h1>
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            <Check className="h-4 w-4" aria-hidden /> Mark all read
          </button>
        </div>
      </HeroReveal>
      <div className="flex flex-col gap-3">
        {alerts.map((a, i) => (
          <HeroReveal key={a.title} delay={0.06 * (i + 1)}>
            <Card
              className={cn(
                "flex items-start gap-4 p-4",
                a.unread && "border-brand-200 bg-brand-50/40"
              )}
            >
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                  a.tone
                )}
              >
                <a.icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{a.title}</p>
                  <span className="shrink-0 text-xs text-ink-muted">{a.time}</span>
                </div>
                <p className="mt-0.5 text-sm text-ink-muted">{a.body}</p>
              </div>
              {a.unread && (
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-600"
                  aria-label="Unread"
                />
              )}
            </Card>
          </HeroReveal>
        ))}
      </div>
    </div>
  );
}
