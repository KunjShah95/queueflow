"use client";

import * as React from "react";
import { AlertTriangle, Sparkles } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const hourlyRisk = [
  { hour: "8AM", risk: 30, color: "bg-brand-100" },
  { hour: "9AM", risk: 45, color: "bg-brand-200" },
  { hour: "10AM", risk: 60, color: "bg-brand-300" },
  { hour: "11AM", risk: 90, color: "bg-danger-400" },
  { hour: "12PM", risk: 55, color: "bg-brand-300" },
  { hour: "1PM", risk: 35, color: "bg-brand-200" },
  { hour: "2PM", risk: 25, color: "bg-brand-100" },
];

export default function InsightsContent() {
  return (
    <>
      <Topbar heading="AI Insight Center" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <p className="text-sm text-ink-muted">Predictive analytics and operational foresight.</p>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Predictive Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-700" /> Predictive Actions
              </CardTitle>
              <p className="text-sm text-ink-muted">Recommended adjustments for the next 48 hours.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="brand">High Confidence</Badge>
                  <span className="text-xs text-ink-muted">Tomorrow, 9AM</span>
                </div>
                <p className="mb-3 text-sm text-ink">35% surge in walk-ins expected. Open overflow queue.</p>
                <Button size="sm" className="w-full">Deploy Staff</Button>
              </div>
              <div className="rounded-xl border border-app-border bg-white p-4">
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="live">Medium Confidence</Badge>
                  <span className="text-xs text-ink-muted">Thurs, 2PM</span>
                </div>
                <p className="mb-3 text-sm text-ink">Historical lull detected. Opportunity for staff breaks.</p>
                <Button size="sm" variant="outline" className="w-full">Review Schedule</Button>
              </div>
            </CardContent>
          </Card>

          {/* Charts */}
          <div className="space-y-6 xl:col-span-2">
            {/* No-Show Probability */}
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <div>
                  <CardTitle>No-Show Probability</CardTitle>
                  <p className="text-sm text-ink-muted">Today&apos;s risk by hour</p>
                </div>
                <button className="text-sm font-medium text-brand-700 hover:text-brand-900">View Details</button>
              </CardHeader>
              <CardContent>
                <div className="flex h-48 items-end gap-2 px-2">
                  {hourlyRisk.map((h) => (
                    <div key={h.hour} className="relative flex flex-1 flex-col items-center">
                      <div
                        className={cn("w-full rounded-t transition-all hover:opacity-80", h.color)}
                        style={{ height: `${h.risk}%` }}
                      />
                      <span className="mt-2 text-[10px] text-ink-muted">{h.hour}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 text-center text-xs text-ink-muted">
                  <span className="font-semibold text-danger-600">11 AM (Peak)</span>
                </div>
              </CardContent>
            </Card>

            {/* Demand Leveling */}
            <Card>
              <CardContent className="flex flex-col items-center gap-6 p-6 md:flex-row">
                <div className="flex-1">
                  <CardTitle className="mb-1">Demand Leveling</CardTitle>
                  <p className="mb-4 text-sm text-ink-muted">Current load vs. optimal capacity</p>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span>Walk-ins</span>
                        <span className="font-semibold text-danger-600">120%</span>
                      </div>
                      <Progress value={100} className="h-2" indicatorClassName="bg-danger-500" />
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span>Appointments</span>
                        <span className="font-semibold text-success-700">85%</span>
                      </div>
                      <Progress value={85} className="h-2" indicatorClassName="bg-success-600" />
                    </div>
                  </div>
                </div>
                <div className="w-full rounded-xl border border-warn-100 bg-warn-50 p-4 text-center md:w-48">
                  <AlertTriangle className="mx-auto h-8 w-8 text-warn-600" />
                  <p className="mt-1 text-xs font-medium text-ink">Imbalance</p>
                  <p className="text-xs text-ink-muted">Redirect walk-ins to balance wait times.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
