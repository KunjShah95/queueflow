"use client";

import {
  CalendarDays,
  ListOrdered,
  UserPlus,
  Stethoscope,
  MonitorDot,
  BarChart3,
} from "lucide-react";
import { Sidebar } from "@/components/shell/sidebar";
import { StaffMobileBar } from "@/components/shell/staff-mobile-bar";

const nav = [
  { label: "Today's Schedule", href: "/staff", icon: CalendarDays },
  { label: "Queue Monitor", href: "/staff/queue", icon: ListOrdered },
  { label: "Walk-in Registration", href: "/staff/walk-in", icon: UserPlus },
  { label: "Active Consultation", href: "/staff/consultation", icon: Stethoscope },
  { label: "Workspace", href: "/staff/workspace", icon: MonitorDot },
  { label: "My Performance", href: "/staff/performance", icon: BarChart3 },
];

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-app-bg">
      <Sidebar
        items={nav}
        title="Staff"
        subtitle="Staff Portal"
        user={{ name: "Dr. Sarah Okafor", role: "General Practitioner" }}
      />
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">{children}</div>
      <StaffMobileBar items={nav.slice(0, 4)} />
    </div>
  );
}
