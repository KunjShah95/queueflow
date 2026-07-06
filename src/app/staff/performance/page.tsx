"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { Users, Timer, Star, CheckCircle2 } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";

const weekly = [
  { day: "Mon", patients: 12, avgMin: 17 },
  { day: "Tue", patients: 15, avgMin: 19 },
  { day: "Wed", patients: 11, avgMin: 16 },
  { day: "Thu", patients: 16, avgMin: 18 },
  { day: "Fri", patients: 14, avgMin: 15 },
  { day: "Sat", patients: 8, avgMin: 14 },
];

const satisfaction = [
  { week: "W1", score: 4.6 },
  { week: "W2", score: 4.7 },
  { week: "W3", score: 4.6 },
  { week: "W4", score: 4.8 },
  { week: "W5", score: 4.9 },
  { week: "W6", score: 4.9 },
];

export default function MyPerformancePage() {
  return (
    <>
      <Topbar heading="My Performance" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <MetricCard
            label="Patients this week"
            value="76"
            icon={Users}
            delta="+8 vs last week"
            deltaDirection="up"
          />
          <MetricCard
            label="Avg consultation"
            value="17m"
            icon={Timer}
            delta="-1.5m vs last week"
            deltaDirection="down"
          />
          <MetricCard
            label="Satisfaction"
            value="4.9"
            icon={Star}
            hint="From 41 post-visit ratings"
          />
          <MetricCard
            label="On-time starts"
            value="93%"
            icon={CheckCircle2}
            delta="+4% vs last week"
            deltaDirection="up"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Patients seen per day</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekly} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8f0" vertical={false} />
                  <XAxis dataKey="day" stroke="#5d6b82" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#5d6b82" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(56,112,184,0.06)" }}
                    contentStyle={{ borderRadius: 12, border: "1px solid #e3e8f0", fontSize: 12 }}
                  />
                  <Bar dataKey="patients" fill="#1c3a68" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Patient satisfaction trend</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={satisfaction} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8f0" vertical={false} />
                  <XAxis dataKey="week" stroke="#5d6b82" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={[4, 5]} stroke="#5d6b82" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid #e3e8f0", fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#059669"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#059669" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Highlights</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 pt-0 sm:grid-cols-3">
            {[
              { label: "Fastest service line", value: "Vaccinations — 9m avg" },
              { label: "Most common visit", value: "General Consultation (38%)" },
              { label: "Best day", value: "Friday — 15m avg, 4.9★" },
            ].map((h) => (
              <div key={h.label} className="rounded-xl border border-app-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {h.label}
                </p>
                <p className="mt-1 font-semibold text-ink">{h.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
