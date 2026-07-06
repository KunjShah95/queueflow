"use client";

import * as React from "react";
import { TrendingUp, Users, Timer, Star, MessageSquare } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { Progress } from "@/components/ui/progress";

const satisfactionBreakdown = [
  { label: "Communication", score: 4.9, pct: 98 },
  { label: "Wait Time (Perceived)", score: 4.5, pct: 90 },
  { label: "Clarity", score: 4.8, pct: 96 },
];

export default function StaffAnalyticsContent() {
  return (
    <>
      <Topbar heading="Performance Overview" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-xl text-ink">Staff Performance</h2>
            <p className="text-sm text-ink-muted">Organization-wide analytics</p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Main Efficiency */}
          <Card className="relative overflow-hidden xl:col-span-8">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/5 blur-3xl" />
            <CardContent className="flex flex-col items-center gap-8 p-8 lg:flex-row">
              <div className="relative h-44 w-44 shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#e3e8f0" strokeWidth="8" strokeDasharray="264 264" strokeLinecap="round" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#1c3a68" strokeWidth="8" strokeDasharray="242 264" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-brand-800">92%</span>
                  <span className="text-xs uppercase tracking-wider text-ink-muted">Excellent</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="mb-2 font-display text-lg text-ink">Overall Efficiency</h3>
                <p className="mb-4 text-sm text-ink-muted">Operating 14% above clinic average.</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-app-bg p-3">
                    <span className="text-xs text-ink-muted">Target</span>
                    <p className="text-sm font-bold text-ink">85%</p>
                  </div>
                  <div className="rounded-lg border-l-4 border-success-600 bg-app-bg p-3">
                    <span className="text-xs text-ink-muted">Trend</span>
                    <p className="flex items-center gap-0.5 text-sm font-bold text-success-700">
                      <TrendingUp className="h-4 w-4" /> +7%
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Side metrics */}
          <div className="flex flex-col gap-6 xl:col-span-4">
            <MetricCard label="Patients Served" value="24" icon={Users} hint="/ 30 target" />
            <MetricCard label="Avg Handle Time" value="12m" icon={Timer} delta="-2m vs avg" deltaDirection="down" />
          </div>

          {/* Satisfaction */}
          <Card className="xl:col-span-12">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-brand-700" /> Patient Satisfaction
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-brand-800">4.8</span>
                <div className="flex text-warn-600">
                  {[1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  <Star className="h-4 w-4 fill-current/50" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  {satisfactionBreakdown.map((s) => (
                    <div key={s.label}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span>{s.label}</span>
                        <span className="font-semibold">{s.score}</span>
                      </div>
                      <Progress value={s.pct} className="h-2" />
                    </div>
                  ))}
                </div>
                <Card className="bg-app-bg p-4">
                  <div className="mb-2 flex items-center gap-1 text-xs font-semibold text-ink-muted">
                    <MessageSquare className="h-3.5 w-3.5 text-warn-600" /> Recent Feedback
                  </div>
                  <p className="text-sm italic text-ink-muted">
                    &ldquo;Dr. Jenkins was incredibly efficient but didn&apos;t make me feel rushed.&rdquo;
                  </p>
                  <p className="mt-2 text-right text-xs text-ink-muted">&mdash; Patient, 10:45 AM</p>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
