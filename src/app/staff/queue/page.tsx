"use client";

import * as React from "react";
import {
  PhoneCall,
  PauseCircle,
  UserX,
  ArrowUpCircle,
  Siren,
  Clock,
} from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Lane = "standard" | "priority" | "walk-in";

const initialQueue = [
  { id: 1, name: "Lucia Mendez", service: "General Consultation", waited: "0 min", lane: "standard" as Lane, serving: true },
  { id: 2, name: "Jordan Rivera", service: "General Consultation", waited: "12 min", lane: "standard" as Lane, serving: false },
  { id: 3, name: "Elena Vasquez", service: "Urgent Assessment", waited: "4 min", lane: "priority" as Lane, serving: false },
  { id: 4, name: "Marcus Bell", service: "Blood Test Review", waited: "18 min", lane: "standard" as Lane, serving: false },
  { id: 5, name: "Priya Sharma", service: "Walk-in Enquiry", waited: "7 min", lane: "walk-in" as Lane, serving: false },
  { id: 6, name: "Tom Keller", service: "Prescription Renewal", waited: "22 min", lane: "walk-in" as Lane, serving: false },
];

const laneStyles: Record<Lane, { label: string; chip: string }> = {
  standard: { label: "Standard", chip: "bg-brand-50 text-brand-700" },
  priority: { label: "Priority", chip: "bg-danger-50 text-danger-700" },
  "walk-in": { label: "Walk-in", chip: "bg-warn-50 text-warn-700" },
};

export default function StaffQueueMonitor() {
  const [queue, setQueue] = React.useState(initialQueue);

  const serving = queue.find((q) => q.serving);
  const waiting = queue.filter((q) => !q.serving);

  const callNext = () => {
    setQueue((prev) => {
      const rest = prev.filter((q) => !q.serving);
      if (rest.length === 0) return prev;
      // Priority lane always jumps the line.
      const next =
        rest.find((q) => q.lane === "priority") ?? rest[0];
      return rest.map((q) => ({ ...q, serving: q.id === next.id }));
    });
  };

  return (
    <>
      <Topbar heading="Queue Monitor" live />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        {/* Now serving */}
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-6 border-l-4 border-success-600 p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Badge variant="live" className="mb-3">
                <LiveDot /> Now serving
              </Badge>
              {serving ? (
                <>
                  <p className="text-3xl font-bold text-ink">{serving.name}</p>
                  <p className="text-ink-muted">
                    {serving.service} · Room 4 · started 6 min ago
                  </p>
                </>
              ) : (
                <p className="text-2xl font-semibold text-ink-muted">
                  Counter idle
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={callNext}>
                <PhoneCall className="h-5 w-5" /> Call next
              </Button>
              <Button variant="outline" size="lg">
                <PauseCircle className="h-5 w-5" /> Hold queue
              </Button>
              <Button variant="danger" size="lg">
                <Siren className="h-5 w-5" /> Emergency override
              </Button>
            </div>
          </div>
        </Card>

        {/* Waiting list */}
        <Card>
          <div className="flex items-center justify-between border-b border-app-border px-6 py-4">
            <h2 className="font-semibold text-ink">
              Waiting ({waiting.length})
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-ink-muted">
              <Clock className="h-4 w-4" aria-hidden /> Avg wait 11 min
            </p>
          </div>
          <ol className="divide-y divide-app-border">
            {waiting.map((p, i) => (
              <li key={p.id} className="flex items-center gap-4 px-6 py-4">
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold",
                    p.lane === "priority"
                      ? "bg-danger-50 text-danger-700"
                      : "bg-app-bg text-ink-muted"
                  )}
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">{p.name}</p>
                  <p className="truncate text-sm text-ink-muted">{p.service}</p>
                </div>
                <span
                  className={cn(
                    "hidden rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex",
                    laneStyles[p.lane].chip
                  )}
                >
                  {laneStyles[p.lane].label}
                </span>
                <span className="hidden w-20 text-right text-sm text-ink-muted md:block">
                  {p.waited}
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Move ${p.name} up`}
                  >
                    <ArrowUpCircle className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Mark ${p.name} as no-show`}
                    className="text-danger-600 hover:bg-danger-50"
                    onClick={() =>
                      setQueue((prev) => prev.filter((q) => q.id !== p.id))
                    }
                  >
                    <UserX className="h-5 w-5" />
                  </Button>
                </div>
              </li>
            ))}
            {waiting.length === 0 && (
              <li className="px-6 py-12 text-center text-ink-muted">
                Queue is clear. New arrivals will appear here in real time.
              </li>
            )}
          </ol>
        </Card>
      </div>
    </>
  );
}
