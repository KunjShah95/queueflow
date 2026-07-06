import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  FlaskConical,
  Pill,
  History,
  ChevronRight,
  Users,
} from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge, LiveDot } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const metadata: Metadata = {
  title: "Consultation Workspace",
  description:
    "Active consultation workspace. Manage appointments, take notes, and deliver services efficiently.",
};

const history = [
  { date: "Mar 14, 2026", title: "Hypertension follow-up", note: "Adjusted medication dosage. BP 142/95." },
  { date: "Nov 02, 2025", title: "Annual physical", note: "All markers within range except BP." },
  { date: "Jun 21, 2025", title: "General consultation", note: "Reported occasional headaches." },
];

export default function ConsultationWorkspacePage() {
  return (
    <>
      <Topbar heading="Consultation Workspace" live />
      <div className="grid flex-1 gap-6 p-4 xl:grid-cols-4 lg:p-8">
        {/* Main record */}
        <div className="space-y-6 xl:col-span-3">
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-xl">LM</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-xl font-bold text-ink">Lucia Mendez</h1>
                  <p className="text-sm text-ink-muted">
                    34 · Female · Patient #48213 · Penicillin allergy
                  </p>
                </div>
              </div>
              <Badge variant="live">
                <LiveDot /> Room 4 · 06:24 elapsed
              </Badge>
            </div>
          </Card>

          <Tabs defaultValue="notes">
            <TabsList>
              <TabsTrigger value="notes">
                <FileText className="mr-1.5 h-4 w-4" aria-hidden /> Notes
              </TabsTrigger>
              <TabsTrigger value="labs">
                <FlaskConical className="mr-1.5 h-4 w-4" aria-hidden /> Labs
              </TabsTrigger>
              <TabsTrigger value="meds">
                <Pill className="mr-1.5 h-4 w-4" aria-hidden /> Medications
              </TabsTrigger>
              <TabsTrigger value="history">
                <History className="mr-1.5 h-4 w-4" aria-hidden /> History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="notes">
              <Card className="p-6">
                <textarea
                  rows={10}
                  aria-label="Consultation notes"
                  className="w-full rounded-lg border border-app-border bg-white px-4 py-3 text-sm text-ink focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  defaultValue={"Chief complaint: routine BP review.\n\nBP 128/82 — improved from March (142/95). Patient reports better sleep since medication change. Continue current dosage, review again in 3 months."}
                />
                <p className="mt-2 text-xs text-ink-muted">Auto-saved 12 seconds ago</p>
              </Card>
            </TabsContent>

            <TabsContent value="labs">
              <Card>
                <CardContent className="divide-y divide-app-border p-0">
                  {[
                    { name: "Lipid panel", date: "Jun 30, 2026", status: "Normal", tone: "live" as const },
                    { name: "HbA1c", date: "Jun 30, 2026", status: "5.4% — Normal", tone: "live" as const },
                    { name: "Vitamin D", date: "Mar 14, 2026", status: "Low — supplement advised", tone: "warn" as const },
                  ].map((lab) => (
                    <div key={lab.name} className="flex items-center justify-between px-6 py-4">
                      <div>
                        <p className="font-semibold text-ink">{lab.name}</p>
                        <p className="text-xs text-ink-muted">{lab.date}</p>
                      </div>
                      <Badge variant={lab.tone}>{lab.status}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meds">
              <Card>
                <CardContent className="divide-y divide-app-border p-0">
                  {[
                    { name: "Lisinopril 10mg", detail: "1x daily · since Nov 2025", active: true },
                    { name: "Vitamin D3 2000IU", detail: "1x daily · since Mar 2026", active: true },
                    { name: "Amlodipine 5mg", detail: "Discontinued Nov 2025", active: false },
                  ].map((m) => (
                    <div key={m.name} className="flex items-center justify-between px-6 py-4">
                      <div>
                        <p className={m.active ? "font-semibold text-ink" : "font-semibold text-ink-muted line-through"}>
                          {m.name}
                        </p>
                        <p className="text-xs text-ink-muted">{m.detail}</p>
                      </div>
                      <Badge variant={m.active ? "brand" : "neutral"}>
                        {m.active ? "Active" : "Stopped"}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardContent className="divide-y divide-app-border p-0">
                  {history.map((h) => (
                    <div key={h.date} className="px-6 py-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                        {h.date}
                      </p>
                      <p className="font-semibold text-ink">{h.title}</p>
                      <p className="text-sm text-ink-muted">{h.note}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Up next rail */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="h-4 w-4 text-brand-700" aria-hidden /> Up next
              </CardTitle>
              <Link
                href="/staff/queue"
                className="text-sm font-medium text-brand-700 hover:text-brand-900"
              >
                Queue
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {[
                { name: "Jordan Rivera", service: "General Consultation", eta: "Waiting 12m" },
                { name: "Elena Vasquez", service: "Urgent Assessment", eta: "Priority" },
                { name: "Marcus Bell", service: "Blood Test Review", eta: "Waiting 18m" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between rounded-lg border border-app-border p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                    <p className="truncate text-xs text-ink-muted">{p.service}</p>
                  </div>
                  <span className="flex shrink-0 items-center text-xs text-ink-muted">
                    {p.eta} <ChevronRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="p-5">
            <h2 className="mb-3 text-sm font-semibold text-ink">Session shortcuts</h2>
            <div className="grid gap-2">
              {["Order lab test", "Write prescription", "Refer to specialist", "Print visit summary"].map((s) => (
                <button
                  key={s}
                  type="button"
                  className="flex items-center justify-between rounded-lg border border-app-border px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  {s}
                  <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
