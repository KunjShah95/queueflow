"use client";

import * as React from "react";
import { ListOrdered, Users, Clock, Building2, PhoneCall } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useQueueData, useBranchStats } from "@/lib/api/data";

type QueueItem = { id: number; name: string; service: string; branch: string; wait: string; lane: "standard" | "priority" | "walk-in"; serving: boolean };

export default function QueueStatusContent() {
  const queueEntries = useQueueData()
  const branchStats = useBranchStats()

  const queues: QueueItem[] = queueEntries.map((e, i) => ({
    id: parseInt(e.id.replace("#", "")) || i + 1,
    name: e.name,
    service: e.service,
    branch: e.branch,
    wait: e.wait,
    lane: ("standard" as "standard"),
    serving: e.status === "Live" || e.status === "Serving",
  }))
  const serving = queues.find((q) => q.serving);
  const waiting = queues.filter((q) => !q.serving);

  return (
    <>
      <Topbar heading="Live Queue Status" live />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <MetricCard label="Total in Queue" value={String(queues.length)} icon={Users} delta="+5 vs yesterday" deltaDirection="up" deltaPositive={false} />
          <MetricCard label="Avg Wait" value="—" icon={Clock} delta="-3m vs yesterday" deltaDirection="down" />
          <MetricCard label="Active Branches" value={String(branchStats.length)} icon={Building2} hint="All reporting live" />
          <MetricCard label="Served Today" value="—" icon={ListOrdered} delta="+12%" deltaDirection="up" />
        </div>

        {/* Branch Overview Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {branchStats.map((b) => (
            <Card key={b.name} className="p-4">
              <div className="flex items-center gap-3">
                <span className={cn("h-3 w-3 rounded-full", b.color)} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{b.name}</p>
                  <p className="text-xs text-ink-muted">{b.count} waiting · avg {b.wait}</p>
                </div>
              </div>
              <Badge variant={b.status === "overloaded" ? "danger" : b.status === "delayed" ? "warn" : b.status === "efficient" ? "live" : "brand"} className="mt-2">
                {b.status === "overloaded" ? "Overloaded" : b.status === "efficient" ? "Efficient" : b.status === "delayed" ? "Delayed" : "Normal"}
              </Badge>
            </Card>
          ))}
        </div>

        {/* Now Serving + Queue */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Now Serving */}
          <Card className="overflow-hidden border-l-4 border-l-success-600">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LiveDot /> Now Serving
              </CardTitle>
            </CardHeader>
            <CardContent>
              {serving ? (
                <div>
                  <p className="text-2xl font-bold text-ink">{serving.name}</p>
                  <p className="text-sm text-ink-muted">{serving.service} · {serving.branch} · started 6 min ago</p>
                </div>
              ) : (
                <p className="text-lg font-semibold text-ink-muted">Counter idle</p>
              )}
              <Button size="sm" className="mt-4">
                <PhoneCall className="h-4 w-4" /> Call Next
              </Button>
            </CardContent>
          </Card>

          {/* Queue List */}
          <Card className="xl:col-span-2">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Waiting ({waiting.length})</CardTitle>
              <p className="flex items-center gap-1 text-sm text-ink-muted">
                <Clock className="h-4 w-4" /> Avg 11 min
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-app-border">
                {waiting.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-4 px-6 py-4">
                    <span className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold",
                      p.lane === "priority" ? "bg-danger-50 text-danger-700" : "bg-app-bg text-ink-muted"
                    )}>{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-ink">{p.name}</p>
                      <p className="truncate text-sm text-ink-muted">{p.service} · {p.branch}</p>
                    </div>
                    <Badge variant={p.lane === "priority" ? "danger" : p.lane === "walk-in" ? "warn" : "brand"}>
                      {p.lane}
                    </Badge>
                    <span className="w-16 text-right text-sm text-ink-muted">{p.wait}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
