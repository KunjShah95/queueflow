"use client";

import * as React from "react";
import Link from "next/link";
import { Waves, ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function MarketingNav() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="nav-blur fixed inset-x-0 top-0 z-50 border-b border-border-warm/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-20 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Waves className="h-7 w-7 text-brand-800" aria-hidden />
          <span className="font-display text-[1.35rem] tracking-tight text-brand-900">
            QueueFlow AI
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="hidden px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/auth/signup"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-brand-900 hover:shadow-elevated"
          >
            Get started
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-border-warm bg-paper lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-6 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-paper-alt"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/auth/signup"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-800 px-5 py-3 text-sm font-semibold text-white"
              >
                Get started <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
