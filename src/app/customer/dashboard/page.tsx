"use client";

import Link from "next/link";
import {
  CalendarPlus,
  Hourglass,
  Clock,
  MapPin,
  Sparkles,
  ChevronRight,
  Star,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { HeroReveal } from "@/components/motion";
import { useApi } from "@/lib/api/hooks";
import { api } from "@/lib/api/client";

export default function CustomerWebDashboard() {
  const { data: user } = useApi(() => api.auth.me().catch(() => null), [])
  const { data: queue } = useApi<any>(() => api.get("/queue?active=true").catch(() => null), [])
  const { data: appointments } = useApi<{ appointments: any[] }>(() => api.appointments.list().catch(() => ({ appointments: [], meta: { page: 1, limit: 20, total: 0, totalPages: 0 } })), [])

  const userName = user?.name?.split(" ")[0] ?? "Jordan"
  const firstQueue = Array.isArray(queue) ? queue[0] : null

  return (
    <div>
      <HeroReveal>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-ink">Welcome back, {userName}</h1>
            <p className="text-ink-muted">
              Here&apos;s everything happening with your visits.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/customer/book"
              className="flex items-center gap-2 rounded-lg bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden /> Book appointment
            </Link>
            <Link
              href="/customer/queue"
              className="flex items-center gap-2 rounded-lg border border-brand-800 px-4 py-2.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
            >
              <Hourglass className="h-4 w-4" aria-hidden /> Join queue
            </Link>
          </div>
        </div>
      </HeroReveal>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {firstQueue && (
            <HeroReveal delay={0.1}>
              <Card className="overflow-hidden">
                <div className="border-l-4 border-success-600 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <Badge variant="live">
                      <LiveDot /> Live queue
                    </Badge>
                    <span className="flex items-center gap-1 text-sm text-ink-muted">
                      <Clock className="h-4 w-4" aria-hidden /> Est. start —
                    </span>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-5xl font-extrabold tracking-tight text-brand-900">
                        #{firstQueue.ticketNumber ?? "—"}
                      </p>
                      <p className="mt-1 text-ink-muted">
                        {firstQueue.service?.name ?? firstQueue.status ?? "Waiting"}
                      </p>
                    </div>
                    <Link
                      href="/customer/queue"
                      className="rounded-lg bg-brand-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
                    >
                      Open live tracker
                    </Link>
                  </div>
                </div>
              </Card>
            </HeroReveal>
          )}

          <HeroReveal delay={0.2}>
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Upcoming appointments</CardTitle>
                <Link
                  href="/customer/schedule"
                  className="text-sm font-medium text-brand-700 hover:text-brand-900"
                >
                  View all
                </Link>
              </CardHeader>
              <CardContent className="divide-y divide-app-border p-0 pb-2">
                {(appointments?.appointments ?? []).length > 0
                  ? appointments!.appointments.slice(0, 3).map((a: any) => (
                      <Link
                        key={a.id}
                        href="/customer/schedule"
                        className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-app-bg"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                            {a.date ? new Date(a.date).toLocaleDateString() + " · " + (a.time ?? "") : "—"}
                          </p>
                          <p className="font-semibold text-ink">{a.service?.name ?? "Appointment"}</p>
                          <p className="flex items-center gap-1 text-sm text-ink-muted">
                            <MapPin className="h-3.5 w-3.5" aria-hidden /> Status: {a.status}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-ink-muted" aria-hidden />
                      </Link>
                    ))
                  : [
                      { date: "Today · 17:00", title: "Physio Follow-up", where: "Northside Wellness · Alex Kim" },
                      { date: "Thu, Jul 9 · 11:30", title: "Dental Check-up", where: "Smile Dental Studio · Dr. Osei" },
                      { date: "Mon, Jul 13 · 09:00", title: "Annual Physical", where: "City Health Clinic · Dr. Sarah" },
                    ].map((a) => (
                      <Link
                        key={a.title}
                        href="/customer/schedule"
                        className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-app-bg"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                            {a.date}
                          </p>
                          <p className="font-semibold text-ink">{a.title}</p>
                          <p className="flex items-center gap-1 text-sm text-ink-muted">
                            <MapPin className="h-3.5 w-3.5" aria-hidden /> {a.where}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-ink-muted" aria-hidden />
                      </Link>
                    ))}
              </CardContent>
            </Card>
          </HeroReveal>
        </div>

        <div className="space-y-6">
          <HeroReveal delay={0.25}>
            <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-5">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-800 text-white">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <h2 className="text-sm font-semibold text-ink">Smart suggestion</h2>
              </div>
              <p className="text-sm text-ink">
                Book your next dental cleaning for{" "}
                <strong>Tuesday at 10:00 AM</strong> — historically the quietest
                slot at Smile Dental Studio.
              </p>
              <Link
                href="/customer/book"
                className="mt-3 inline-block text-sm font-semibold text-brand-700 hover:text-brand-900"
              >
                Book this slot →
              </Link>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.3}>
            <Card className="p-5">
              <h2 className="mb-1 flex items-center gap-2 text-sm font-semibold text-ink">
                <Star className="h-4 w-4 fill-warn-600 text-warn-600" aria-hidden />
                Loyalty status
              </h2>
              <p className="text-2xl font-bold text-ink">320 points</p>
              <p className="mb-3 text-xs text-ink-muted">
                80 points to Platinum tier
              </p>
              <div className="h-2 overflow-hidden rounded-full bg-brand-100">
                <div className="h-full w-4/5 rounded-full bg-warn-600" />
              </div>
            </Card>
          </HeroReveal>

          <HeroReveal delay={0.35}>
            <Card className="p-5">
              <h2 className="mb-3 text-sm font-semibold text-ink">This year</h2>
              <dl className="space-y-2 text-sm">
                {[
                  ["Visits completed", "14"],
                  ["Average wait", "7 min"],
                  ["Time saved vs walk-in", "3.2 hrs"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <dt className="text-ink-muted">{k}</dt>
                    <dd className="font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </HeroReveal>
        </div>
      </div>
    </div>
  );
}
