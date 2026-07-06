"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, ArrowRight, Waves, AlertCircle, ShieldCheck } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  PasswordInput,
  GoogleIcon,
  AppleIcon,
} from "@/components/auth/password-input";
import { authenticate, encodeSession } from "@/lib/auth";

/** Inner component that uses useSearchParams — needs Suspense boundary. */
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/customer";
  const errorMsg = searchParams.get("error");
  const [loginError, setLoginError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const json = await res.json();
        const role: string = json.data.user.role.toLowerCase();
        if (role === "admin") router.push("/admin");
        else if (role === "staff") router.push("/staff");
        else router.push(redirectTo);
        return;
      }
    } catch {}

    const user = authenticate(email, password);
    if (!user) {
      setLoginError("Invalid email or password. Try admin@queueflow.ai / admin123");
      setLoading(false);
      return;
    }

    document.cookie = encodeSession(user);

    if (user.role === "admin") router.push("/admin");
    else if (user.role === "staff") router.push("/staff");
    else router.push(redirectTo);
  };

  return (
    <div className="w-full max-w-md">
      <HeroReveal>
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-brand-800 shadow-soft">
            <Waves className="h-8 w-8 text-white" aria-hidden />
          </div>
          <h1 className="mb-1 text-2xl font-bold text-ink">Welcome back</h1>
          <p className="text-ink-muted">
            Sign in to manage your appointments and queue status.
          </p>
        </div>
      </HeroReveal>

      {/* Auth error from middleware redirect */}
      {errorMsg && (
        <HeroReveal delay={0.05}>
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-danger-100 bg-danger-50 p-4 text-sm text-danger-800">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger-600" aria-hidden />
            {errorMsg}
          </div>
        </HeroReveal>
      )}

      {/* Login error */}
      {loginError && (
        <HeroReveal delay={0.05}>
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-warn-100 bg-warn-50 p-4 text-sm text-warn-800">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warn-600" aria-hidden />
            {loginError}
          </div>
        </HeroReveal>
      )}

      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <HeroReveal delay={0.1}>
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
                placeholder="Enter your email"
                required
                className="h-14 pl-11"
              />
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.2}>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/auth/login"
                className="text-xs font-medium text-brand-700 hover:text-brand-900"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput id="password" />
          </div>
        </HeroReveal>

        <HeroReveal delay={0.3}>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
            {!loading && <ArrowRight className="h-5 w-5" aria-hidden />}
          </Button>
        </HeroReveal>

        <HeroReveal delay={0.35}>
          <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-brand-700">
              <ShieldCheck className="h-4 w-4" />
              Demo Accounts
            </div>
            <div className="space-y-1.5 text-xs text-ink-muted">
              <p>
                <strong className="text-ink">Admin:</strong>{" "}
                admin@queueflow.ai / admin123
              </p>
              <p>
                <strong className="text-ink">Staff:</strong>{" "}
                staff@queueflow.ai / staff123
              </p>
              <p>
                <strong className="text-ink">Customer:</strong>{" "}
                any email + password works
              </p>
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.4}>
          <div className="flex items-center">
            <div className="flex-grow border-t border-border-warm" />
            <span className="mx-4 text-xs text-ink-muted">Or continue with</span>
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
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-brand-700 hover:text-brand-900"
          >
            Sign up
          </Link>
        </p>
      </HeroReveal>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense>
      <LoginForm />
    </React.Suspense>
  );
}
