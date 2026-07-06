"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Stethoscope,
  Flower2,
  Landmark,
  Building2,
  MapPin,
  Map,
  Sparkles,
} from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

const filters = ["Nearby", "Fastest", "Top Rated"];

const categories = [
  { label: "Medical", icon: Stethoscope, color: "text-brand-700" },
  { label: "Wellness", icon: Flower2, color: "text-success-700" },
  { label: "Banking", icon: Landmark, color: "text-warn-700" },
  { label: "Govt", icon: Building2, color: "text-ink-muted" },
];

const branches = [
  {
    name: "City Health Clinic",
    wait: "5 min wait",
    tone: "success" as const,
    distance: "1.2 miles away • 123 Main St",
    recommended: true,
  },
  {
    name: "First National Bank",
    wait: "15 min wait",
    tone: "warn" as const,
    distance: "2.5 miles away • 456 Oak Ave",
    recommended: false,
  },
  {
    name: "Northside Wellness Spa",
    wait: "25 min wait",
    tone: "warn" as const,
    distance: "3.8 miles away • 789 Pine Rd",
    recommended: false,
  },
];

export default function BookServicesPage() {
  const [activeFilter, setActiveFilter] = React.useState("Nearby");

  return (
    <div className="mx-auto max-w-2xl">
      <HeroReveal>
        <h1 className="mb-4 text-2xl font-bold text-ink">Find &amp; book services</h1>
        <div className="relative mb-4">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
          <input
            type="text"
            placeholder="Search services, staff, or branches"
            className="h-12 w-full rounded-lg border border-app-border bg-white pl-12 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </HeroReveal>

      <HeroReveal delay={0.08}>
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={cn(
                "h-8 shrink-0 rounded-full border px-4 text-sm font-medium shadow-soft transition-colors",
                activeFilter === f
                  ? "border-brand-800 bg-brand-800 text-white"
                  : "border-app-border bg-white text-ink-muted hover:border-brand-400"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </HeroReveal>

      <HeroReveal delay={0.16}>
        <section className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-ink">Categories</h2>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((c) => (
              <button
                key={c.label}
                type="button"
                className="flex h-20 flex-col items-center justify-center rounded-lg border border-app-border bg-white p-2 shadow-soft transition-transform active:scale-95"
              >
                <c.icon className={`mb-1 h-6 w-6 ${c.color}`} aria-hidden />
                <span className="text-center text-xs font-medium leading-tight text-ink-muted">
                  {c.label}
                </span>
              </button>
            ))}
          </div>
        </section>
      </HeroReveal>

      <HeroReveal delay={0.24}>
        <section>
          <h2 className="mb-3 text-lg font-semibold text-ink">Nearby branches</h2>
          <div className="flex flex-col gap-4">
            {branches.map((b) => (
              <div
                key={b.name}
                className="relative overflow-hidden rounded-lg border border-app-border bg-white shadow-soft"
              >
                <div
                  className={cn(
                    "absolute bottom-0 left-0 top-0 w-1",
                    b.tone === "success" ? "bg-success-600" : "bg-warn-600"
                  )}
                />
                <div className="p-4 pl-6">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-ink">{b.name}</h3>
                    <span
                      className={cn(
                        "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                        b.tone === "success"
                          ? "bg-success-50 text-success-700"
                          : "bg-warn-50 text-warn-700"
                      )}
                    >
                      {b.tone === "success" && (
                        <span className="h-2 w-2 animate-pulse rounded-full bg-success-600" />
                      )}
                      {b.wait}
                    </span>
                  </div>
                  {b.recommended && (
                    <p className="mb-1 flex items-center gap-1 text-xs font-medium text-brand-700">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden />
                      AI recommended — shortest wait for your service
                    </p>
                  )}
                  <p className="mb-3 flex items-center gap-1 text-sm text-ink-muted">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {b.distance}
                  </p>
                  <div className="flex gap-3">
                    <Link
                      href="/customer/queue"
                      className="flex h-12 flex-1 items-center justify-center rounded-lg bg-brand-800 text-sm font-semibold text-white transition-transform hover:bg-brand-900 active:scale-95"
                    >
                      Join queue
                    </Link>
                    <button
                      type="button"
                      aria-label={`View ${b.name} on map`}
                      className="flex h-12 w-12 items-center justify-center rounded-lg border border-brand-800 text-brand-800 transition-transform hover:bg-brand-50 active:scale-95"
                    >
                      <Map className="h-5 w-5" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </HeroReveal>
    </div>
  );
}
