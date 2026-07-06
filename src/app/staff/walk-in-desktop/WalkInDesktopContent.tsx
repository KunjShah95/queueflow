"use client";

import * as React from "react";
import Link from "next/link";
import { UserPlus, Search, Users, Timer, TicketCheck } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/metric-card";

const walkIns = [
  { ticket: "W-41", name: "Priya Sharma", service: "Walk-in Enquiry", issued: "13:05", wait: "7 min", status: "Waiting", tone: "brand" as const },
  { ticket: "W-40", name: "Tom Keller", service: "Prescription Renewal", issued: "12:50", wait: "22 min", status: "Waiting", tone: "warn" as const },
  { ticket: "W-39", name: "Ada Nwosu", service: "Blood Pressure Check", issued: "12:32", wait: "—", status: "Serving", tone: "live" as const },
  { ticket: "W-38", name: "Sam Ortiz", service: "General Consultation", issued: "12:10", wait: "—", status: "Completed", tone: "neutral" as const },
  { ticket: "W-37", name: "Mia Chen", service: "Vaccination", issued: "11:58", wait: "—", status: "No-show", tone: "danger" as const },
];

export default function WalkInDesktopContent() {
  return (
    <>
      <Topbar heading="Walk-in Hub" live />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="grid flex-1 grid-cols-3 gap-4">
            <MetricCard label="Walk-ins today" value="23" icon={Users} />
            <MetricCard label="Avg walk-in wait" value="14m" icon={Timer} delta="-3m vs yesterday" deltaDirection="down" />
            <MetricCard label="Served without booking" value="19" icon={TicketCheck} />
          </div>
          <Link
            href="/staff/walk-in"
            className="flex h-12 shrink-0 items-center gap-2 rounded-xl bg-brand-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
          >
            <UserPlus className="h-4 w-4" aria-hidden /> New walk-in
          </Link>
        </div>

        <Card>
          <div className="flex items-center justify-between gap-4 border-b border-app-border px-6 py-4">
            <h2 className="font-semibold text-ink">Today&apos;s walk-ins</h2>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
              <input
                type="text"
                placeholder="Search ticket or name"
                className="h-9 w-56 rounded-lg border border-app-border bg-app-bg pl-9 pr-3 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-app-border text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-6 py-3">Ticket</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Service</th>
                  <th className="px-6 py-3">Issued</th>
                  <th className="px-6 py-3">Waiting</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {walkIns.map((w) => (
                  <tr key={w.ticket} className="transition-colors hover:bg-app-bg">
                    <td className="px-6 py-4 font-mono font-semibold text-ink">{w.ticket}</td>
                    <td className="px-6 py-4 font-medium text-ink">{w.name}</td>
                    <td className="px-6 py-4 text-ink-muted">{w.service}</td>
                    <td className="px-6 py-4 font-mono text-ink-muted">{w.issued}</td>
                    <td className="px-6 py-4 text-ink-muted">{w.wait}</td>
                    <td className="px-6 py-4"><Badge variant={w.tone}>{w.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
