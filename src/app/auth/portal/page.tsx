"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, ArrowRight, ShieldCheck, Waves, LineChart, Users, Clock } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PasswordInput, GoogleIcon } from "@/components/auth/password-input";

export default function AuthPortalPage() {
  const router = useRouter();
  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border-warm bg-white shadow-elevated lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-800 to-brand-950 p-10 text-white lg:flex">
        <div className="grid-pattern absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-2.5">
          <Waves className="h-7 w-7" aria-hidden />
          <span className="font-display text-xl tracking-tight">QueueFlow AI</span>
        </div>
        <div className="relative">
          <h2 className="mb-4 font-display text-3xl leading-tight">
            The operations cockpit for appointment-led businesses.
          </h2>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4" aria-hidden /> Real-time queues across every branch
            </li>
            <li className="flex items-center gap-2.5">
              <LineChart className="h-4 w-4" aria-hidden /> AI wait-time and no-show predictions
            </li>
            <li className="flex items-center gap-2.5">
              <Users className="h-4 w-4" aria-hidden /> Staff scheduling that adapts to demand
            </li>
          </ul>
        </div>
        <p className="relative text-xs text-white/50">
          Trusted by 500+ branches worldwide.
        </p>
      </div>

      {/* Form panel */}
      <div className="p-8 sm:p-10">
        <HeroReveal>
          <h1 className="mb-1 text-2xl font-bold text-ink">Staff &amp; admin portal</h1>
          <p className="mb-8 text-ink-muted">
            Sign in with your organization credentials.
          </p>
        </HeroReveal>

        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/admin");
          }}
        >
          <HeroReveal delay={0.1}>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Work email</Label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
                  aria-hidden
                />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@clinic.com"
                  required
                  className="h-12 pl-11"
                />
              </div>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.15}>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/auth/portal"
                  className="text-xs font-medium text-brand-700 hover:text-brand-900"
                >
                  Forgot?
                </Link>
              </div>
              <PasswordInput id="password" placeholder="••••••••" />
            </div>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <div className="flex items-center gap-2.5 rounded-xl border border-brand-100 bg-brand-50/70 p-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-700" aria-hidden />
              <div>
                <p className="text-sm font-medium text-ink">
                  Two-factor authentication active
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  A prompt will be sent to your device.
                </p>
              </div>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.25}>
            <Button type="submit" size="md" className="w-full">
              Sign in <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </HeroReveal>

          <HeroReveal delay={0.3}>
            <div className="flex items-center py-1">
              <div className="flex-grow border-t border-border-warm" />
              <span className="mx-4 text-xs text-ink-muted">or</span>
              <div className="flex-grow border-t border-border-warm" />
            </div>
            <Button type="button" variant="outline" size="md" className="mt-1 w-full">
              <GoogleIcon className="h-5 w-5" /> Continue with Google
            </Button>
          </HeroReveal>
        </form>

        <HeroReveal delay={0.4}>
          <p className="mt-8 text-center text-sm text-ink-muted">
            Setting up a new organization?{" "}
            <Link
              href="/auth/create-account"
              className="font-medium text-brand-700 hover:text-brand-900"
            >
              Create account
            </Link>
          </p>
        </HeroReveal>
      </div>
    </div>
  );
}
