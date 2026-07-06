"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarPlus,
  Hourglass,
  Bell,
  User,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Home", href: "/customer", icon: Home },
  { label: "Book", href: "/customer/book", icon: CalendarPlus },
  { label: "Queue", href: "/customer/queue", icon: Hourglass },
  { label: "Alerts", href: "/customer/alerts", icon: Bell },
  { label: "Profile", href: "/customer/profile", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 z-50 flex h-16 w-full items-center justify-around border-t border-app-border bg-white px-4 pb-safe shadow-soft md:hidden"
    >
      {tabs.map((tab) => {
        const active =
          tab.href === pathname ||
          (tab.href !== "/customer" && pathname.startsWith(tab.href));
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-full w-16 flex-col items-center justify-center rounded-lg transition-transform active:scale-95",
              active ? "text-brand-800" : "text-ink-muted hover:text-ink"
            )}
          >
            <tab.icon
              className="h-6 w-6"
              strokeWidth={active ? 2.4 : 1.8}
              aria-hidden
            />
            <span className="mt-0.5 text-[11px] font-medium">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
