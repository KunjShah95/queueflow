"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Waves, LogOut, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { clearSessionCookie } from "@/lib/auth";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export function Sidebar({
  items,
  title,
  subtitle,
  user,
}: {
  items: NavItem[];
  title: string;
  subtitle: string;
  user: { name: string; role: string };
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = clearSessionCookie();
    // Replace so the user can't press "back" to see the protected page
    router.replace("/auth/login");
  };

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-app-border bg-white">
      <div className="flex h-16 items-center gap-2.5 border-b border-app-border px-6">
        <Waves className="h-6 w-6 text-brand-800" aria-hidden />
        <div>
          <span className="font-display text-lg text-brand-900 tracking-tight">
            QueueFlow AI
          </span>
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted -mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label={title}>
        {items.map((item) => {
          const active =
            item.href === pathname ||
            (item.href !== "/" && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-50 text-brand-800"
                  : "text-ink-muted hover:bg-app-bg hover:text-ink"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-3 border-t border-app-border p-4">
        <Avatar>
          <AvatarFallback>
            {user.name
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
          <p className="truncate text-xs text-ink-muted">{user.role}</p>
        </div>
        <button
          onClick={handleLogout}
          title="Log out"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-danger-50 hover:text-danger-600"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
