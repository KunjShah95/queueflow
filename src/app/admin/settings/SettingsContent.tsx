"use client";

import * as React from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const services = [
  { name: "General Consultation", duration: "30 min", price: "$150.00", color: "bg-success-600" },
  { name: "Specialist Review", duration: "60 min", price: "$300.00", color: "bg-warn-600" },
  { name: "Follow-up", duration: "15 min", price: "$75.00", color: "bg-success-600" },
];

export default function SettingsContent() {
  const [tab, setTab] = React.useState("services");

  return (
    <>
      <Topbar heading="Configuration Editor" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        <p className="text-sm text-ink-muted">Manage services, team, and working hours.</p>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-app-border">
          {["Services", "Team", "Working Hours"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t.toLowerCase().replace(" ", ""))}
              className={cn(
                "pb-3 text-sm transition-colors",
                tab === t.toLowerCase().replace(" ", "")
                  ? "border-b-2 border-brand-800 font-semibold text-brand-800"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Services Table */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-app-border px-6 py-4">
              <h3 className="font-semibold text-ink">Active Services</h3>
              <Button size="sm"><Plus className="h-4 w-4" /> Add Service</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-app-border bg-app-bg text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    <th className="px-6 py-3 text-left">Service Name</th>
                    <th className="px-6 py-3 text-left">Duration</th>
                    <th className="px-6 py-3 text-left">Price</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border">
                  {services.map((s) => (
                    <tr key={s.name} className="transition-colors hover:bg-app-bg">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={cn("h-2 w-8 rounded-full", s.color)} />
                          {s.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-ink-muted">{s.duration}</td>
                      <td className="px-6 py-4 text-ink-muted">{s.price}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 text-brand-700 hover:text-brand-900"><Edit className="h-4 w-4" /></button>
                        <button className="p-1 text-danger-600 hover:text-danger-700"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Edit Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Edit Service</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-muted">Service Name</label>
                <Input defaultValue="General Consultation" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-ink-muted">Duration (min)</label>
                  <Input type="number" defaultValue="30" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-ink-muted">Price ($)</label>
                  <Input type="number" defaultValue="150.00" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-muted">Status</label>
                <select className="flex h-12 w-full rounded-lg border border-app-border bg-white px-4 text-sm text-ink">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 border-t border-app-border pt-4">
                <Button variant="ghost" size="sm">Cancel</Button>
                <Button size="sm">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
