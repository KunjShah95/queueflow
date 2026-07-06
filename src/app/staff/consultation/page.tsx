"use client";

import * as React from "react";
import {
  CheckCircle2,
  CalendarPlus,
  FileText,
  AlertCircle,
  Timer,
} from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea, Label } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useStaffQueueData } from "@/lib/api/data";

export default function ActiveConsultationPage() {
  const queue = useStaffQueueData()
  const currentPatient = queue.find((p) => p.serving) ?? queue[0]
  const initials = currentPatient?.name?.split(" ").map((s: string) => s[0]).join("") ?? "—"
  const [elapsed, setElapsed] = React.useState(6 * 60 + 24);

  React.useEffect(() => {
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <>
      <Topbar heading="Active Consultation" live />
      <div className="grid flex-1 gap-6 p-4 lg:grid-cols-3 lg:p-8">
        {/* Patient panel */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="text-lg">{initials}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-lg font-bold text-ink">{currentPatient?.name ?? "No patient"}</h1>
              <p className="text-sm text-ink-muted">Serving · {currentPatient?.service ?? "—"}</p>
            </div>
          </div>
          <Badge variant="live" className="mb-4">
            <LiveDot /> In consultation · Room 4
          </Badge>
          <Separator className="my-4" />
          <dl className="space-y-3 text-sm">
            {[
              ["Service", currentPatient?.service ?? "—"],
              ["Booked slot", "—"],
              ["Wait time", currentPatient?.waited ?? "—"],
              ["Notes", "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-right font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-warn-100 bg-warn-50 p-3 text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warn-700" aria-hidden />
            <p className="text-warn-800">
              Follow-up from March visit: review blood pressure medication.
            </p>
          </div>
        </Card>

        {/* Notes + actions */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="flex items-center justify-between p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                <Timer className="h-6 w-6 text-brand-700" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Session time
                </p>
                <p className="font-mono text-3xl font-bold text-ink" aria-live="off">
                  {mm}:{ss}
                </p>
              </div>
            </div>
            <p className="hidden text-sm text-ink-muted sm:block">
              Booked for 20 min · 2 waiting after this
            </p>
          </Card>

          <Card className="p-6">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-brand-700" aria-hidden />
              <Label htmlFor="notes" className="text-base">
                Consultation notes
              </Label>
            </div>
            <Textarea
              id="notes"
              rows={8}
              placeholder="Symptoms, observations, prescriptions…"
              defaultValue="BP 128/82 — improved from March (142/95). Patient reports better sleep since medication change."
            />
            <p className="mt-2 text-xs text-ink-muted">
              Auto-saved · visible only to clinical staff
            </p>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" variant="success">
              <CheckCircle2 className="h-5 w-5" /> Complete consultation
            </Button>
            <Button size="lg" variant="outline">
              <CalendarPlus className="h-5 w-5" /> Schedule follow-up
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
