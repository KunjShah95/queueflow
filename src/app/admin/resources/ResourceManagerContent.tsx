"use client";

import * as React from "react";
import { Building2, Users, DoorOpen, UserPlus, Search, GripVertical, Filter } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const rooms = [
  { name: "Room 101", status: "In Use", staff: "Dr. John Doe", role: "Consultation", patient: "S. Smith", duration: "15m", lane: "occupied", color: "bg-warn-600" },
  { name: "Room 102", status: "In Use", staff: "Nurse A. Wong", role: "Vitals", patient: "M. Johnson", duration: "45m", lane: "overdue", color: "bg-danger-500" },
  { name: "Room 103", status: "Available", staff: null, role: null, patient: null, duration: null, lane: "available", color: "border-2 border-dashed border-brand-300" },
  { name: "Room 104", status: "Available", staff: null, role: null, patient: null, duration: null, lane: "available", color: "border-2 border-dashed border-brand-300" },
];

const waitingQueue = [
  { pos: "Q1", name: "Robert Davis", service: "Checkup", wait: "22m", urgent: true },
  { pos: "Q2", name: "Emily Chen", service: "Follow-up", wait: "15m", urgent: false },
  { pos: "Q3", name: "Michael Brown", service: "Vaccination", wait: "5m", urgent: false },
  { pos: "Q4", name: "Sarah Wilson", service: "Consultation", wait: "30m", urgent: true },
];

export default function ResourceManagerContent() {
  return (
    <>
      <Topbar heading="Resource Assignment" branch="Central Branch" />
      <div className="flex-1 space-y-6 overflow-y-auto p-4 lg:p-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <MetricCard label="Total Resources" value="24" icon={Building2} />
          <MetricCard label="Available" value="08" icon={DoorOpen} delta="Ready to assign" deltaDirection="up" />
          <MetricCard label="Occupied" value="16" icon={Users} delta="At capacity" deltaDirection="up" deltaPositive={false} />
          <MetricCard label="Waiting Queue" value="12" icon={UserPlus} delta="" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Floor Plan */}
          <div className="space-y-4 xl:col-span-2">
            <h3 className="text-sm font-semibold text-ink">Floor Plan</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {rooms.map((room) => (
                <Card key={room.name} className={cn("overflow-hidden", room.lane === "available" ? "border-dashed" : "")}>
                  {room.lane !== "available" && <div className={cn("h-1", room.color.replace("bg-", ""))} style={room.lane === "available" ? {} : { backgroundColor: room.color.replace("bg-", "") }} />}
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DoorOpen className={cn("h-4 w-4", room.lane === "available" ? "text-ink-muted" : "text-warn-600")} />
                        <span className="text-sm font-semibold text-ink">{room.name}</span>
                      </div>
                      <Badge variant={room.lane === "overdue" ? "danger" : room.lane === "occupied" ? "warn" : "neutral"}>
                        {room.status}
                      </Badge>
                    </div>
                    {room.staff && (
                      <div className="mt-3">
                        <div className="mb-2 flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
                            {room.staff.split(" ").map(p => p[0]).slice(0, 2).join("")}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-ink">{room.staff}</p>
                            <p className="text-xs text-ink-muted">{room.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-app-bg p-2.5 text-xs">
                          <span><span className="text-ink-muted">Patient:</span> {room.patient}</span>
                          <span className={cn(room.lane === "overdue" ? "text-danger-600" : "text-ink-muted")}>{room.duration}</span>
                        </div>
                      </div>
                    )}
                    {room.lane === "available" && (
                      <div className="flex flex-col items-center justify-center py-6 text-center">
                        <UserPlus className="mb-2 h-8 w-8 text-brand-300" />
                        <p className="text-sm font-medium text-brand-600">Drop patient here</p>
                        <p className="text-xs text-ink-muted">Drag from queue</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Waiting Queue Panel */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">Waiting Queue</h3>
              <Badge variant="danger">{waitingQueue.length} Waiting</Badge>
            </div>
            <Card>
              <div className="flex items-center gap-2 border-b border-app-border px-4 py-3">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input type="text" placeholder="Search queue..." className="h-9 w-full rounded-lg border border-app-border bg-app-bg pl-9 pr-3 text-xs focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100" />
                </div>
                <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-app-border">
                  <Filter className="h-4 w-4 text-ink-muted" />
                </button>
              </div>
              <div className="divide-y divide-app-border">
                {waitingQueue.map((q) => (
                  <div key={q.pos} className="flex cursor-grab items-center gap-3 px-4 py-3 transition-colors hover:bg-app-bg">
                    <GripVertical className="h-4 w-4 text-app-border" />
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-app-bg text-xs font-bold text-ink-muted">{q.pos}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ink">{q.name}</p>
                      <p className="text-xs text-ink-muted">{q.service}</p>
                    </div>
                    <span className={cn("text-xs", q.urgent ? "font-semibold text-danger-600" : "text-ink-muted")}>{q.wait}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
