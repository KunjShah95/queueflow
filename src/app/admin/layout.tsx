"use client";

import * as React from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Building2,
  BrainCircuit,
  Settings2,
  BarChart3,
  User,
  CreditCard,
  Cog,
} from "lucide-react";
import { Sidebar } from "@/components/shell/sidebar";
import { StaffMobileBar } from "@/components/shell/staff-mobile-bar";
import type { NavItem } from "@/components/shell/sidebar";

const nav: NavItem[] = [
  { label: "Executive Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Live Queue Status", href: "/admin/queue", icon: ListOrdered },
  { label: "Multi-Branch Map", href: "/admin/branches", icon: Building2 },
  { label: "AI Insights Center", href: "/admin/insights", icon: BrainCircuit },
  { label: "Resource Manager", href: "/admin/resources", icon: Settings2 },
  { label: "Staff Analytics", href: "/admin/performance", icon: BarChart3 },
  { label: "Customer Record", href: "/admin/customers", icon: User },
  { label: "Payments Hub", href: "/admin/payments", icon: CreditCard },
  { label: "Org Settings", href: "/admin/settings", icon: Cog },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-app-bg">
      <Sidebar
        items={nav}
        title="Admin"
        subtitle="Business Owner"
        user={{ name: "Alex Johnson", role: "Super Admin" }}
      />
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">{children}</div>
      <StaffMobileBar items={nav.slice(0, 4)} />
    </div>
  );
}
