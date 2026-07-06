"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, User, ArrowRight, Waves } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  PasswordInput,
  GoogleIcon,
  AppleIcon,
} from "@/components/auth/password-input";

export default function SignupPage() {
  const router = useRouter();
  return (
    <div className="w-full max-w-md">
      <HeroReveal>
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-brand-800 shadow-soft">
            <Waves className="h-8 w-8 text-white" aria-hidden />
          </div>
          <h1 className="mb-1 text-2xl font-bold text-ink">Create your account</h1>
          <p className="text-ink-muted">
            Book appointments, skip lines, and track queues in real time.
          </p>
        </div>
      </HeroReveal>

      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/onboarding/welcome");
        }}
      >
        <HeroReveal delay={0.1}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Full name</Label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
                aria-hidden
              />
              <Input
                id="name"
                name="name"
                placeholder="Jordan Rivera"
                required
                className="h-14 pl-11"
              />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.15}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
                aria-hidden
              />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="h-14 pl-11"
              />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.2}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <PasswordInput id="password" placeholder="8+ characters" />
            <p className="text-xs text-ink-muted">
              Use at least 8 characters with one number.
            </p>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.25}>
          <label className="flex items-start gap-3 text-sm text-ink-muted">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-5 w-5 rounded border-app-border text-brand-800 focus:ring-brand-500"
            />
            <span>
              I agree to the{" "}
              <Link href="/#" className="font-medium text-brand-700 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/#" className="font-medium text-brand-700 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
        </HeroReveal>

        <HeroReveal delay={0.3}>
          <Button type="submit" size="lg" className="w-full">
            Create account <ArrowRight className="h-5 w-5" aria-hidden />
          </Button>
        </HeroReveal>

        <HeroReveal delay={0.4}>
          <div className="flex items-center">
            <div className="flex-grow border-t border-border-warm" />
            <span className="mx-4 text-xs text-ink-muted">Or sign up with</span>
            <div className="flex-grow border-t border-border-warm" />
          </div>
          <div className="mt-4 flex gap-4">
            <Button type="button" variant="outline" size="lg" className="flex-1">
              <GoogleIcon className="h-5 w-5" /> Google
            </Button>
            <Button type="button" variant="outline" size="lg" className="flex-1">
              <AppleIcon className="h-5 w-5" /> Apple
            </Button>
          </div>
        </HeroReveal>
      </form>

      <HeroReveal delay={0.5}>
        <p className="mt-8 text-center text-ink-muted">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-brand-700 hover:text-brand-900"
          >
            Sign in
          </Link>
        </p>
      </HeroReveal>
    </div>
  );
}
