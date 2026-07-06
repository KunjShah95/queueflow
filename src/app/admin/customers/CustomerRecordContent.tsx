"use client";

import * as React from "react";
import { User, Cake, BadgeCheck, Syringe, FlaskConical, MessageSquare, Edit } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const visitHistory = [
  { icon: Syringe, title: "Annual Checkup", date: "Oct 12, 2023 · Dr. Miller", status: "Completed" },
  { icon: FlaskConical, title: "Blood Work Panel", date: "Sep 5, 2023 · Lab A", status: "Completed" },
  { icon: Syringe, title: "Flu Vaccine", date: "Aug 15, 2023 · Dr. Miller", status: "Completed" },
];

export default function CustomerRecordContent() {
  return (
    <>
      <Topbar heading="Patient Profile" />
      <div className="flex-1 space-y-6 p-4 lg:p-8">
        {/* Patient Header */}
        <Card className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-800" />
          <CardContent className="flex flex-col items-start gap-6 p-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <Avatar className="h-20 w-20 bg-gradient-to-br from-brand-50 to-brand-100">
                <AvatarFallback className="bg-transparent text-2xl text-brand-800">
                  <User className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-display text-xl text-ink">Robert J. Harrison</h2>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-ink-muted">
                  <span className="flex items-center gap-1"><Cake className="h-3.5 w-3.5" /> DOB: 05/14/1952 (71y)</span>
                  <span className="flex items-center gap-1"><BadgeCheck className="h-3.5 w-3.5" /> ID: PT-889021</span>
                </div>
              </div>
            </div>
            <div className="grid w-full grid-cols-2 gap-4 border-t border-app-border pt-4 lg:w-auto lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
              <div>
                <p className="text-xs text-ink-muted">Blood Type</p>
                <p className="text-sm font-semibold text-ink">O Positive</p>
              </div>
              <div>
                <p className="text-xs text-ink-muted">Primary Care</p>
                <p className="text-sm font-semibold text-ink">Dr. S. Miller</p>
              </div>
              <div className="col-span-2">
                <p className="mb-1 text-xs text-ink-muted">Allergies</p>
                <div className="flex gap-1.5">
                  <Badge variant="danger">Penicillin</Badge>
                  <Badge variant="neutral">Latex</Badge>
                </div>
              </div>
            </div>
            <div className="flex w-full gap-3 lg:w-auto">
              <Button size="sm" variant="outline"><Edit className="h-4 w-4" /> Edit</Button>
              <Button size="sm"><MessageSquare className="h-4 w-4" /> Message</Button>
            </div>
          </CardContent>
        </Card>

        {/* History & Records */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Visit History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {visitHistory.map((v) => (
                <div key={v.title} className="flex items-center gap-4 border-b border-app-border/50 pb-4 last:border-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50">
                    <v.icon className="h-5 w-5 text-brand-700" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">{v.title}</p>
                    <p className="text-xs text-ink-muted">{v.date}</p>
                  </div>
                  <Badge variant="live">{v.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Insurance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-ink-muted">Provider</p>
                <p className="text-sm font-medium text-ink">BlueCross BlueShield</p>
              </div>
              <div>
                <p className="text-xs text-ink-muted">Group ID</p>
                <p className="text-sm font-medium text-ink">BCS-87291</p>
              </div>
              <div>
                <p className="text-xs text-ink-muted">Member Since</p>
                <p className="text-sm font-medium text-ink">2019</p>
              </div>
              <Separator />
              <Badge variant="live">Active</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
