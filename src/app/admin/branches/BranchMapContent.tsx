"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Building2, AlertTriangle, CircleCheck } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BranchLocation } from "./LeafletBranchMap";

// Dynamically import the Leaflet map (SSR disabled — Leaflet needs window)
const LeafletBranchMap = dynamic(
  () => import("./LeafletBranchMap"),
  { ssr: false, loading: () => <MapFallback /> }
);

/** Skeleton shown while the map is loading. */
function MapFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#f0ece6]">
      <div className="flex flex-col items-center gap-2 text-ink-muted">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-700 border-t-transparent" />
        <span className="text-sm">Loading map…</span>
      </div>
    </div>
  );
}

const branches: BranchLocation[] = [
  {
    id: "DT-001", name: "Downtown Flagship", status: "Efficient", tone: "live", wait: "5m", occupancy: 65,
    lat: 40.7128, lng: -74.0060, color: "bg-success-600",
  },
  {
    id: "WH-492", name: "Westside Hub", status: "Overloaded", tone: "danger", wait: "45m", occupancy: 98,
    lat: 40.7580, lng: -74.0030, color: "bg-danger-500",
  },
  {
    id: "SL-112", name: "South Loop", status: "Delayed", tone: "warn", wait: "22m", occupancy: 82,
    lat: 40.7300, lng: -73.9920, color: "bg-warn-600",
  },
  {
    id: "NS-201", name: "Northside", status: "Normal", tone: "brand", wait: "15m", occupancy: 70,
    lat: 40.7650, lng: -73.9780, color: "bg-brand-500",
  },
];

function BranchStatusCards() {
  return (
    <>
      {branches.map((b) => (
        <Card key={b.id} className={cn("overflow-hidden", b.tone === "danger" && "border-danger-200")}>
          <div className={cn("h-1.5 w-full", b.color)} />
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-ink">{b.name}</h4>
                <p className="text-xs text-ink-muted">{b.id}</p>
              </div>
              <Badge variant={b.tone} className="flex items-center gap-1">
                {b.tone === "danger" && <AlertTriangle className="h-3 w-3" />}
                {b.tone === "live" && <CircleCheck className="h-3 w-3" />}
                {b.status}
              </Badge>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-app-bg p-2.5">
                <p className="text-xs text-ink-muted">Wait</p>
                <p className={cn("text-sm font-bold", b.tone === "danger" ? "text-danger-600" : b.tone === "warn" ? "text-warn-700" : "text-ink")}>{b.wait}</p>
              </div>
              <div className="rounded-lg bg-app-bg p-2.5">
                <p className="text-xs text-ink-muted">Occupancy</p>
                <p className="text-sm font-bold text-ink">{b.occupancy}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default function BranchMapContent() {
  return (
    <>
      <Topbar heading="Network Health" />
      <div className="flex-1 overflow-y-auto bg-gradient-to-br from-paper to-paper-alt p-0">
        {/* Real interactive Leaflet map */}
        <div className="relative h-64 sm:h-80 lg:h-[50vh]">
          <LeafletBranchMap branches={branches} />
        </div>

        {/* Branch Status Cards */}
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-ink">
              <Building2 className="h-5 w-5 text-brand-700" /> Network Health
            </h3>
            <p className="text-sm text-ink-muted">{branches.length} active branches</p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <BranchStatusCards />
          </div>
        </div>
      </div>
    </>
  );
}
