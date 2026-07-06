"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/components/shell/sidebar";
import { cn } from "@/lib/utils";

/** Bottom tab bar for staff tablet/mobile views. */
export function StaffMobileBar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Staff"
      className="fixed bottom-0 z-50 flex h-16 w-full items-center justify-around border-t border-app-border bg-white px-2 pb-safe lg:hidden"
    >
      {items.map((item) => {
        const active =
          item.href === pathname ||
          (item.href !== "/staff" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-full flex-1 flex-col items-center justify-center rounded-lg transition-transform active:scale-95",
              active ? "text-brand-800" : "text-ink-muted"
            )}
          >
            <item.icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} aria-hidden />
            <span className="mt-0.5 max-w-20 truncate text-[10px] font-medium">
              {item.label.split(" ")[0]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
