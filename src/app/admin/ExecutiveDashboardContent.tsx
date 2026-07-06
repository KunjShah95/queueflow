"use client";

import * as React from "react";
import { TrendingUp, Users, Clock, CalendarCheck, Zap, ArrowRight } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { MetricCard } from "@/components/metric-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const queueData = [
  { id: "#1042", name: "Sarah Jenkins", service: "Consultation", branch: "Northside", wait: "24m", status: "Delayed", tone: "danger" as const },
  { id: "#1043", name: "Michael Chen", service: "Standard", branch: "Downtown", wait: "12m", status: "Live", tone: "live" as const },
  { id: "#1044", name: "Emily Davis", service: "Premium", branch: "Downtown", wait: "5m", status: "Live", tone: "live" as const },
  { id: "#1045", name: "Robert Kim", service: "Consultation", branch: "Westside", wait: "18m", status: "Waiting", tone: "brand" as const },
  { id: "#1046", name: "Lisa Park", service: "Check-up", branch: "South Loop", wait: "8m", status: "Waiting", tone: "brand" as const },
];

export default function ExecutiveDashboardContent() {
  return (
    <>
      <Topbar heading="Executive Overview" live branch="All Branches" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <MetricCard label="Revenue Today" value="$14,250" icon={TrendingUp} delta="+8%" deltaDirection="up" />
          <MetricCard label="Avg Wait Time" value="18m" icon={Clock} delta="+2m" deltaDirection="up" deltaPositive={false} />
          <MetricCard label="Total Bookings" value="342" icon={CalendarCheck} delta="+12%" deltaDirection="up" />
          <MetricCard label="Staff Efficiency" value="94/100" icon={Zap} hint="14% above target" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Live Queue Table */}
          <Card className="xl:col-span-2 overflow-hidden">
            <div className="flex items-center justify-between border-b border-app-border px-6 py-4">
              <h2 className="font-semibold text-ink">Live Queue Monitor</h2>
              <Button size="sm">
                <Users className="h-4 w-4" /> Add Walk-in
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-app-border bg-app-bg text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    <th className="px-6 py-3 text-left">ID</th>
                    <th className="px-6 py-3 text-left">Client</th>
                    <th className="px-6 py-3 text-left">Service</th>
                    <th className="px-6 py-3 text-left">Branch</th>
                    <th className="px-6 py-3 text-left">Wait</th>
                    <th className="px-6 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border">
                  {queueData.map((row) => (
                    <tr key={row.id} className="transition-colors hover:bg-app-bg">
                      <td className="px-6 py-3.5 font-mono font-medium text-ink">{row.id}</td>
                      <td className="px-6 py-3.5 font-medium text-ink">{row.name}</td>
                      <td className="px-6 py-3.5 text-ink-muted">{row.service}</td>
                      <td className="px-6 py-3.5 text-ink-muted">{row.branch}</td>
                      <td className={cn("px-6 py-3.5 font-medium", row.status === "Delayed" ? "text-danger-600" : "text-ink-muted")}>
                        {row.wait}
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge variant={row.tone}>{row.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* AI Insights Panel */}
          <Card className="overflow-hidden">
            <CardHeader className="flex-row items-center gap-2 border-b border-app-border">
              <Zap className="h-5 w-5 text-brand-700" aria-hidden />
              <CardTitle className="text-base">AI Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              <div className="rounded-xl border-l-4 border-danger-600 bg-danger-50 p-4">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-danger-700">
                  <TrendingUp className="h-3.5 w-3.5" /> Staffing Alert
                </div>
                <p className="mb-2 text-xs text-ink-muted">
                  Downtown expected to exceed capacity at 2 PM. +1 staff recommended.
                </p>
                <button className="text-xs font-medium text-brand-700 hover:text-brand-900">
                  Deploy Staff <ArrowRight className="ml-0.5 inline h-3 w-3" />
                </button>
              </div>
              <div className="rounded-xl border-l-4 border-success-700 bg-success-50 p-4">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-success-700">
                  <TrendingUp className="h-3.5 w-3.5" /> Revenue Forecast
                </div>
                <p className="text-xs text-ink-muted">
                  Premium bookings up 15% this week. Consider targeted promos.
                </p>
              </div>
              <div className="rounded-xl border-l-4 border-brand-700 bg-brand-50 p-4">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-brand-700">
                  <Clock className="h-3.5 w-3.5" /> Queue Optimization
                </div>
                <p className="text-xs text-ink-muted">
                  Average handle time dropped 3 min. Slot density increased.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Demand Forecast</CardTitle>
              <p className="text-sm text-ink-muted">Next 24 Hours</p>
            </CardHeader>
            <CardContent>
              <div className="flex h-44 items-end gap-2">
                {[35, 50, 42, 65, 55, 78, 90, 82, 68, 45, 30, 25].map((h, i) => (
                  <div key={i} className="relative flex flex-1 flex-col items-center">
                    <div
                      className="w-full rounded-t bg-brand-700/70 transition-all hover:bg-brand-700"
                      style={{ height: `${h}%` }}
                    />
                    <span className="mt-1 text-[10px] text-ink-muted">
                      {["Now", "", "", "", "", "", "Peak", "", "", "", "", "+24h"][i] || ""}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>No-Show Analytics</CardTitle>
              <p className="text-sm text-ink-muted">This Week</p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center gap-8">
                <div className="relative h-32 w-32">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#e3e8f0" strokeWidth="8" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#1c3a68" strokeWidth="8" strokeDasharray="264 264" strokeDashoffset="79" strokeLinecap="round" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#059669" strokeWidth="8" strokeDasharray="264 264" strokeDashoffset="105" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-ink">12%</span>
                    <span className="text-xs text-ink-muted">No-show</span>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-brand-800" />
                    <span>Completed (70%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-success-600" />
                    <span>Rescheduled (18%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-danger-400" />
                    <span>No-Show (12%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
