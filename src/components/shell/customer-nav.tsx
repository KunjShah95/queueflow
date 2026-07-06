"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const links = [
  { label: "Home", href: "/customer" },
  { label: "Book", href: "/customer/book" },
  { label: "Live Queue", href: "/customer/queue" },
  { label: "Schedule", href: "/customer/schedule" },
];

export function CustomerDesktopNav() {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-2">
      <nav className="mr-4 hidden items-center gap-6 md:flex" aria-label="Customer">
        {links.map((l) => {
          const active =
            l.href === pathname ||
            (l.href !== "/customer" && pathname.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "border-b-2 pb-1 text-sm font-medium transition-colors",
                active
                  ? "border-brand-800 font-semibold text-brand-800"
                  : "border-transparent text-ink-muted hover:text-brand-800"
              )}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/customer/alerts"
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-app-bg"
      >
        <Bell className="h-5 w-5" aria-hidden />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger-600" />
      </Link>
      <Link href="/customer/profile" aria-label="Profile">
        <Avatar>
          <AvatarFallback>JR</AvatarFallback>
        </Avatar>
      </Link>
    </div>
  );
}
