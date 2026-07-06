"use client";

import * as React from "react";
import { UserPlus, Ticket, Clock, Sparkles } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfidenceChip } from "@/components/ai-card";
import { useServices } from "@/lib/api/data";
import { api } from "@/lib/api/client";

export default function WalkInRegistrationPage() {
  const services = useServices()
  const [selected, setSelected] = React.useState(services[0]?.name ?? "");
  const [issued, setIssued] = React.useState<null | { ticket: string }>(null);

  return (
    <>
      <Topbar heading="Walk-in Registration" />
      <div className="grid flex-1 gap-6 p-4 lg:grid-cols-5 lg:p-8">
        {/* Form */}
        <Card className="p-6 lg:col-span-3">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50">
              <UserPlus className="h-5 w-5 text-brand-700" aria-hidden />
            </span>
            <div>
              <h1 className="text-lg font-semibold text-ink">Register walk-in</h1>
              <p className="text-sm text-ink-muted">
                Adds the customer to the live queue instantly.
              </p>
            </div>
          </div>

          <form
            className="space-y-5"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement
              const name = (form.elements.namedItem("name") as HTMLInputElement)?.value
              try {
                await api.post("/queue", { name, serviceName: selected, type: "WALK_IN" })
              } catch {}
              setIssued({ ticket: "W-" + String(Math.floor(Math.random() * 90) + 10) });
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Customer name</Label>
                <Input id="name" placeholder="Full name" required />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Mobile (for alerts)</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-ink">
                Service
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {services.map((s) => (
                  <label
                    key={s.name}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 text-sm transition-colors ${
                      selected === s.name
                        ? "border-brand-600 bg-brand-50"
                        : "border-app-border bg-white hover:border-brand-300"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="service"
                        checked={selected === s.name}
                        onChange={() => setSelected(s.name)}
                        className="h-4 w-4 border-app-border text-brand-800 focus:ring-brand-500"
                      />
                      <span className="font-medium text-ink">{s.name}</span>
                    </span>
                    <span className="text-xs text-ink-muted">{s.wait}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="flex items-center gap-3 text-sm text-ink">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-app-border text-brand-800 focus:ring-brand-500"
              />
              Mark as priority (urgent / accessibility need)
            </label>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              <Ticket className="h-5 w-5" /> Issue ticket &amp; join queue
            </Button>
          </form>
        </Card>

        {/* Queue impact panel */}
        <div className="space-y-6 lg:col-span-2">
          {issued && (
            <Card className="border-success-100 bg-success-50/60 p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-success-700">
                Ticket issued
              </p>
              <p className="my-2 font-mono text-5xl font-extrabold text-ink">
                {issued.ticket}
              </p>
              <p className="text-sm text-ink-muted">
                Position 7 · estimated call time 14:40
              </p>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Clock className="h-4 w-4 text-brand-700" aria-hidden />
              Queue impact preview
            </h2>
            <dl className="space-y-3 text-sm">
              {[
                ["Current queue length", "6 waiting"],
                ["This walk-in would be", "Position 7"],
                ["Estimated wait", "~25 minutes"],
                ["Effect on booked slots", "None — gap at 14:40"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-700" aria-hidden />
              <h2 className="text-sm font-semibold text-ink">Insert suggestion</h2>
              <ConfidenceChip value={91} />
            </div>
            <p className="text-sm text-ink">
              Slot this walk-in into the <strong>14:40 gap</strong> left by a
              cancellation — no impact on booked appointments.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
