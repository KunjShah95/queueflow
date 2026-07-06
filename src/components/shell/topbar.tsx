"use client";

import * as React from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, LiveDot } from "@/components/ui/badge";

export function Topbar({
  heading,
  branch = "Downtown Flagship",
  live = false,
  actions,
}: {
  heading: string;
  branch?: string;
  live?: boolean;
  actions?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-app-border bg-white/85 px-4 backdrop-blur-md lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="truncate text-lg font-semibold text-ink">{heading}</h1>
        {live && (
          <Badge variant="live">
            <LiveDot />
            Live
          </Badge>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="hidden md:flex h-10 items-center gap-2 rounded-lg border border-app-border bg-app-bg px-3 text-sm text-ink-muted transition-colors hover:border-brand-300"
        >
          <Search className="h-4 w-4" aria-hidden />
          <span>Search…</span>
          <kbd className="ml-4 rounded border border-app-border bg-white px-1.5 font-mono text-[11px]">
            ⌘K
          </kbd>
        </button>
        <button
          type="button"
          className="hidden sm:flex h-10 items-center gap-2 rounded-lg border border-app-border px-3 text-sm font-medium text-ink transition-colors hover:bg-app-bg"
        >
          {branch}
          <ChevronDown className="h-4 w-4 text-ink-muted" aria-hidden />
        </button>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Button>
        {actions}
      </div>
    </header>
  );
}
