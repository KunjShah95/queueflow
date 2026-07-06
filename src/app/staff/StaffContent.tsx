"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarDays, Users, Clock, AlertTriangle } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { MetricCard } from "@/components/metric-card";
import { AiCard } from "@/components/ai-card";
import { Card } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const schedule = [
  {
    time: "09:00",
    name: "Amelia Ford",
    service: "Annual Physical",
    duration: "30 min",
    status: "Completed",
    tone: "neutral" as const,
  },
  {
    time: "09:45",
    name: "Noah Patel",
    service: "Follow-up Consultation",
    duration: "20 min",
    status: "Completed",
    tone: "neutral" as const,
  },
  {
    time: "10:30",
    name: "Lucia Mendez",
    service: "General Consultation",
    duration: "20 min",
    status: "In progress",
    tone: "live" as const,
  },
  {
    time: "11:00",
    name: "Jordan Rivera",
    service: "General Consultation",
    duration: "20 min",
    status: "In queue · 3rd",
    tone: "brand" as const,
  },
  {
    time: "11:30",
    name: "Chen Wei",
    service: "Blood Pressure Check",
    duration: "15 min",
    status: "High no-show risk",
    tone: "warn" as const,
  },
  {
    time: "12:00",
    name: "Fatima Al-Rashid",
    service: "Vaccination",
    duration: "10 min",
    status: "Confirmed",
    tone: "brand" as const,
  },
];

export default function StaffScheduleContent() {
  return (
    <>
      <Topbar heading="Today's Schedule" live />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <MetricCard
            label="Appointments today"
            value="14"
            icon={CalendarDays}
            hint="2 completed"
          />
          <MetricCard
            label="Currently waiting"
            value="6"
            icon={Users}
            delta="+2 from 10:00"
            deltaDirection="up"
            deltaPositive={false}
          />
          <MetricCard
            label="Avg consultation"
            value="18m"
            icon={Clock}
            delta="-2m vs last week"
            deltaDirection="down"
          />
          <MetricCard
            label="No-show risk today"
            value="2"
            icon={AlertTriangle}
            hint="Chen Wei · Marcus Bell"
          />
        </div>

        <AiCard
          title="Schedule optimization"
          recommendation="Move Chen Wei's 11:30 slot to 15:00 and pull Fatima Al-Rashid forward — reduces predicted idle time by 22 minutes."
          rationale="Chen Wei has missed 3 of the last 5 morning appointments (72% no-show probability for pre-noon slots). Afternoon slots show a 91% attendance rate for this patient. Fatima checked in early and is already on-site."
          confidence={87}
          onAcceptLabel="Apply changes"
        />

        <Card>
          <div className="flex items-center justify-between border-b border-app-border px-6 py-4">
            <h2 className="font-semibold text-ink">Appointments</h2>
            <Link
              href="/staff/queue"
              className="text-sm font-medium text-brand-700 hover:text-brand-900"
            >
              Open queue monitor →
            </Link>
          </div>
          <ol className="divide-y divide-app-border">
            {schedule.map((a) => (
              <li
                key={`${a.time}-${a.name}`}
                className={cn(
                  "flex items-center gap-4 px-6 py-4",
                  a.tone === "live" && "bg-success-50/40"
                )}
              >
                <span className="w-14 shrink-0 font-mono text-sm font-semibold text-ink">
                  {a.time}
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800">
                  {a.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">{a.name}</p>
                  <p className="truncate text-sm text-ink-muted">
                    {a.service} · {a.duration}
                  </p>
                </div>
                <Badge variant={a.tone}>
                  {a.tone === "live" && <LiveDot />}
                  {a.status}
                </Badge>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}
