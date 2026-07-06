"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Bell,
  CreditCard,
  ShieldCheck,
  Globe,
  LogOut,
  Pencil,
  Star,
} from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useUserProfile } from "@/lib/api/data";

export default function CustomerProfilePage() {
  const profile = useUserProfile()
  const [reminders, setReminders] = React.useState(true);
  const [smsAlerts, setSmsAlerts] = React.useState(false);

  return (
    <div className="mx-auto max-w-2xl">
      <HeroReveal>
        <Card className="mb-6 p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl">{profile.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold text-ink">{profile.name}</h1>
              <p className="text-sm text-ink-muted">{profile.email}</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-warn-700">
                <Star className="h-3.5 w-3.5 fill-warn-600 text-warn-600" aria-hidden />
                {profile.tier} member · {profile.points} loyalty points
              </p>
            </div>
            <button
              type="button"
              aria-label="Edit profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-app-border text-ink-muted transition-colors hover:bg-app-bg"
            >
              <Pencil className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </Card>
      </HeroReveal>

      <HeroReveal delay={0.1}>
        <Card className="mb-6">
          <h2 className="px-6 pt-5 text-sm font-semibold uppercase tracking-wider text-ink-muted">
            Notifications
          </h2>
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-brand-700" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-ink">Appointment reminders</p>
                <p className="text-xs text-ink-muted">24h and 1h before each visit</p>
              </div>
            </div>
            <Switch
              checked={reminders}
              onCheckedChange={setReminders}
              aria-label="Toggle appointment reminders"
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-brand-700" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-ink">SMS queue alerts</p>
                <p className="text-xs text-ink-muted">Texts when you&apos;re 2 spots away</p>
              </div>
            </div>
            <Switch
              checked={smsAlerts}
              onCheckedChange={setSmsAlerts}
              aria-label="Toggle SMS queue alerts"
            />
          </div>
        </Card>
      </HeroReveal>

      <HeroReveal delay={0.2}>
        <Card className="mb-6">
          {[
            { icon: CreditCard, label: "Payment methods", meta: "Visa ···· 4242" },
            { icon: ShieldCheck, label: "Privacy & security", meta: "2FA enabled" },
            { icon: Globe, label: "Language & region", meta: "English (US)" },
          ].map((row, i) => (
            <React.Fragment key={row.label}>
              {i > 0 && <Separator />}
              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-app-bg"
              >
                <span className="flex items-center gap-3">
                  <row.icon className="h-5 w-5 text-ink-muted" aria-hidden />
                  <span className="text-sm font-semibold text-ink">{row.label}</span>
                </span>
                <span className="flex items-center gap-2 text-xs text-ink-muted">
                  {row.meta}
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </React.Fragment>
          ))}
        </Card>
      </HeroReveal>

      <HeroReveal delay={0.3}>
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-danger-100 bg-white py-3.5 text-sm font-semibold text-danger-600 transition-colors hover:bg-danger-50"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Sign out
        </Link>
      </HeroReveal>
    </div>
  );
}
