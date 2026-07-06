"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, BellRing, MapPin } from "lucide-react";
import { HeroReveal } from "@/components/motion";
import { OnboardingHeader } from "@/components/onboarding/stepper";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function StayUpdatedPage() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(true);
  const [location, setLocation] = React.useState(false);

  return (
    <>
      <OnboardingHeader step={3} />
      <HeroReveal>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-brand-50">
            <SlidersHorizontal className="h-11 w-11 text-brand-700" aria-hidden />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-ink">
            Set up your experience
          </h1>
          <p className="mx-auto max-w-sm text-ink-muted">
            We need a few permissions to give you live wait times and help you
            find nearby locations.
          </p>
        </div>
      </HeroReveal>

      <div className="flex flex-1 flex-col gap-4">
        <HeroReveal delay={0.1}>
          <div className="flex items-start gap-4 rounded-xl border border-app-border bg-white p-4 shadow-soft">
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-success-50">
              <BellRing className="h-6 w-6 text-success-700" aria-hidden />
            </span>
            <div className="flex-grow">
              <h2 className="text-lg font-semibold text-ink">Push notifications</h2>
              <p className="mb-4 mt-1 text-sm text-ink-muted">
                Get alerted when it&apos;s your turn in the queue or if there are
                delays.
              </p>
              <div className="flex items-center gap-3">
                <Switch
                  id="notif"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                  aria-label="Toggle push notifications"
                />
                <label
                  htmlFor="notif"
                  className={`text-sm font-semibold ${notifications ? "text-brand-800" : "text-ink-muted"}`}
                >
                  {notifications ? "Enabled" : "Not enabled"}
                </label>
              </div>
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.2}>
          <div className="flex items-start gap-4 rounded-xl border border-app-border bg-white p-4 shadow-soft">
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-warn-50">
              <MapPin className="h-6 w-6 text-warn-700" aria-hidden />
            </span>
            <div className="flex-grow">
              <h2 className="text-lg font-semibold text-ink">Location access</h2>
              <p className="mb-4 mt-1 text-sm text-ink-muted">
                Find the closest branches and join queues before you arrive.
              </p>
              <div className="flex items-center gap-3">
                <Switch
                  id="loc"
                  checked={location}
                  onCheckedChange={setLocation}
                  aria-label="Toggle location access"
                />
                <label
                  htmlFor="loc"
                  className={`text-sm font-semibold ${location ? "text-brand-800" : "text-ink-muted"}`}
                >
                  {location ? "Enabled" : "Not enabled"}
                </label>
              </div>
            </div>
          </div>
        </HeroReveal>
      </div>

      <div className="sticky bottom-0 z-10 mt-auto flex flex-col gap-2 bg-paper pb-4 pt-6">
        <HeroReveal delay={0.3}>
          <Button
            size="lg"
            className="w-full"
            onClick={() => router.push("/customer")}
          >
            Go to dashboard
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="mt-2 w-full"
            onClick={() => router.push("/customer")}
          >
            Skip for now
          </Button>
        </HeroReveal>
      </div>
    </>
  );
}
