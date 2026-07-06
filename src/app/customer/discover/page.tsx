import type { Metadata } from "next";
import Link from "next/link";
import {
  Search,
  Star,
  Clock,
  MapPin,
  Stethoscope,
  Flower2,
  Landmark,
  Scissors,
  Dumbbell,
  Wrench,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { HeroReveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Discover Services",
  description:
    "Discover services offered by nearby branches. Compare wait times and book appointments instantly.",
};

const categories = [
  { label: "Medical", icon: Stethoscope, count: 24 },
  { label: "Wellness", icon: Flower2, count: 18 },
  { label: "Banking", icon: Landmark, count: 9 },
  { label: "Salon", icon: Scissors, count: 31 },
  { label: "Fitness", icon: Dumbbell, count: 12 },
  { label: "Repair", icon: Wrench, count: 15 },
];

const services = [
  {
    name: "General Consultation",
    provider: "City Health Clinic",
    rating: 4.9,
    reviews: 320,
    duration: "20 min",
    wait: "5 min wait",
    tone: "success" as const,
    price: "$45",
  },
  {
    name: "Deep Tissue Massage",
    provider: "Northside Wellness Spa",
    rating: 4.8,
    reviews: 214,
    duration: "60 min",
    wait: "25 min wait",
    tone: "warn" as const,
    price: "$85",
  },
  {
    name: "Account Services",
    provider: "First National Bank",
    rating: 4.6,
    reviews: 142,
    duration: "15 min",
    wait: "15 min wait",
    tone: "warn" as const,
    price: "Free",
  },
  {
    name: "Signature Haircut",
    provider: "Atelier Hair Studio",
    rating: 5.0,
    reviews: 89,
    duration: "45 min",
    wait: "No wait",
    tone: "success" as const,
    price: "$60",
  },
];

export default function DiscoverPage() {
  return (
    <div>
      <HeroReveal>
        <div className="mb-8 rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-8 text-white lg:p-12">
          <h1 className="mb-2 font-display text-3xl lg:text-4xl">
            Discover services near you
          </h1>
          <p className="mb-6 max-w-xl text-white/70">
            Live wait times across every provider. Book a slot or join a queue —
            all from one place.
          </p>
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
              aria-hidden
            />
            <input
              type="text"
              placeholder="Search services, providers, or locations"
              className="h-13 w-full rounded-xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
          </div>
        </div>
      </HeroReveal>

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-ink">Browse categories</h2>
        <Stagger className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {categories.map((c) => (
            <StaggerItem key={c.label}>
              <button
                type="button"
                className="flex w-full flex-col items-center rounded-xl border border-app-border bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
              >
                <c.icon className="mb-2 h-6 w-6 text-brand-700" aria-hidden />
                <span className="text-sm font-semibold text-ink">{c.label}</span>
                <span className="text-xs text-ink-muted">{c.count} providers</span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Popular right now</h2>
          <Link
            href="/customer/book"
            className="text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.name} className="p-5 transition-shadow hover:shadow-card">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-ink">{s.name}</h3>
                  <p className="flex items-center gap-1 text-sm text-ink-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> {s.provider}
                  </p>
                </div>
                <span className="text-lg font-bold text-ink">{s.price}</span>
              </div>
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="flex items-center gap-1 font-medium text-ink">
                  <Star className="h-4 w-4 fill-warn-600 text-warn-600" aria-hidden />
                  {s.rating}
                  <span className="font-normal text-ink-muted">({s.reviews})</span>
                </span>
                <span className="flex items-center gap-1 text-ink-muted">
                  <Clock className="h-4 w-4" aria-hidden /> {s.duration}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    s.tone === "success"
                      ? "bg-success-50 text-success-700"
                      : "bg-warn-50 text-warn-700"
                  )}
                >
                  {s.wait}
                </span>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/customer/book"
                  className="flex h-11 flex-1 items-center justify-center rounded-lg bg-brand-800 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
                >
                  Book a slot
                </Link>
                <Link
                  href="/customer/queue"
                  className="flex h-11 flex-1 items-center justify-center rounded-lg border border-brand-800 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                >
                  Join queue
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
