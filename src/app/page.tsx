import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Check,
  Smartphone,
  LineChart,
  Building2,
  BellRing,
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Plane,
  Star,
  Waves,
  MonitorDot,
} from "lucide-react";
import { MarketingNav } from "@/components/marketing/nav";
import {
  Reveal,
  RevealScale,
  HeroReveal,
  HoverCard,
  SpotlightCard,
} from "@/components/motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "QueueFlow AI — Queue intelligence that respects your time",
  description:
    "Eliminate waiting room anxiety. QueueFlow AI's predictive engine and mobile check-ins help businesses serve customers faster.",
};

const logos = [
  { name: "NexusBank", icon: Landmark },
  { name: "MediCare+", icon: HeartPulse },
  { name: "AuraRetail", icon: ShoppingBag },
  { name: "AeroTransit", icon: Plane },
];

const faqs = [
  {
    q: "How does QueueFlow differ from a simple ticketing system?",
    a: "Traditional ticketing only tracks order. QueueFlow uses AI to predict wait times, optimize staff allocation, and provide real-time mobile updates — turning a passive waiting experience into an active, informed one.",
  },
  {
    q: "Do customers need to download an app?",
    a: "No. Customers can join and track queues entirely through the browser — via QR code or shared link. This dramatically reduces friction and adoption barriers.",
  },
  {
    q: "How accurate are the AI wait predictions?",
    a: "Our models achieve 92% accuracy within 5 minutes after analyzing your branch's historical patterns, real-time traffic, and staff availability. Accuracy improves over time as the model learns your specific operations.",
  },
  {
    q: "Can I integrate QueueFlow with my existing systems?",
    a: "Yes. We offer REST APIs, webhooks, and pre-built integrations with major EHR, CRM, and scheduling platforms. Our Enterprise plan includes custom integration support.",
  },
  {
    q: "What happens during a no-show?",
    a: "The system automatically flags the slot, notifies the next in line, and adjusts wait time estimates across all queues. Our AI also predicts no-show probability so you can overbook strategically.",
  },
];

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
      {children}
    </span>
  );
}

function DashboardMock() {
  return (
    <div className="rounded-xl bg-gradient-to-br from-brand-50 via-white to-paper-alt p-6 sm:p-8">
      <div className="mb-4 grid grid-cols-3 gap-3">
        {[
          { label: "Today's Traffic", value: "342", note: "+12%", up: true },
          { label: "Avg Wait", value: "8m", note: "-3m", up: false },
          { label: "Branches", value: "12", note: "All online", up: null },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-border-warm bg-white p-4">
            <p className="mb-1 text-xs text-ink-muted">{m.label}</p>
            <p className="text-2xl font-bold text-ink">{m.value}</p>
            <p className="flex items-center gap-0.5 text-xs text-brand-700">
              {m.up === true && <TrendingUp className="h-3.5 w-3.5" aria-hidden />}
              {m.up === false && <TrendingDown className="h-3.5 w-3.5" aria-hidden />}
              {m.note}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border-warm bg-white">
        <div className="flex items-center justify-between border-b border-border-warm bg-paper px-4 py-3">
          <span className="text-sm font-medium text-ink">Live Queue</span>
          <span className="text-xs font-medium text-brand-700">3 active →</span>
        </div>
        <div className="divide-y divide-border-warm/50">
          {[
            { branch: "Downtown Flagship", wait: "5 min", tone: "bg-brand-500" },
            { branch: "Westside Hub", wait: "12 min", tone: "bg-warn-600" },
            { branch: "South Loop", wait: "8 min", tone: "bg-brand-500" },
          ].map((row) => (
            <div key={row.branch} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${row.tone}`} />
                <span className="text-sm text-ink">{row.branch}</span>
              </div>
              <span className="text-sm font-medium text-ink">{row.wait}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <main>
        {/* Hero */}
        <section className="hero-bg overflow-hidden pt-32 pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <HeroReveal>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-warm bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-soft">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                  Now with AI-powered predictions
                </span>
              </HeroReveal>
              <HeroReveal delay={0.1}>
                <h1 className="text-display-xl mb-6 font-display text-ink">
                  Queue intelligence
                  <br />
                  <span className="text-gradient">that respects</span>
                  <br />
                  your time.
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.2}>
                <p className="text-body-lg mx-auto mb-10 max-w-xl text-ink-muted">
                  Eliminate waiting room anxiety. QueueFlow AI&apos;s predictive
                  engine and mobile check-ins help businesses serve customers
                  faster while giving people their time back.
                </p>
              </HeroReveal>
              <HeroReveal delay={0.3}>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href="/auth/signup"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-800 px-8 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-px hover:bg-brand-900 hover:shadow-elevated"
                  >
                    Start free — no card
                    <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-brand-800 px-8 py-3.5 text-base font-medium text-brand-800 transition-all hover:-translate-y-px hover:bg-brand-50"
                  >
                    <PlayCircle className="h-5 w-5" aria-hidden />
                    Watch demo
                  </Link>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.4}>
                <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-ink-muted">
                  <CheckCircle2 className="h-4 w-4 text-brand-700" aria-hidden />
                  No credit card required · 14-day free trial
                </p>
              </HeroReveal>
            </div>

            {/* Product mockup */}
            <RevealScale delay={0.5} className="relative mt-16 lg:mt-20">
              <div className="relative mx-auto max-w-4xl">
                <div className="overflow-hidden rounded-2xl border border-border-warm bg-white shadow-elevated">
                  <div className="flex items-center gap-1.5 border-b border-border-warm bg-paper-alt px-4 py-3">
                    <div className="h-3 w-3 rounded-full bg-border-warm-strong" />
                    <div className="h-3 w-3 rounded-full bg-border-warm-strong" />
                    <div className="h-3 w-3 rounded-full bg-border-warm-strong" />
                    <span className="ml-3 text-xs font-medium text-ink-muted">
                      dashboard.queueflow.ai
                    </span>
                  </div>
                  <div className="p-1 sm:p-2">
                    <DashboardMock />
                  </div>
                </div>
                <div className="absolute -inset-4 -z-10 rounded-[32px] bg-brand-500/5 blur-3xl" />
              </div>
            </RevealScale>
          </div>
        </section>

        {/* Social proof */}
        <section className="border-y border-border-warm/70 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              <span className="text-sm font-medium uppercase tracking-wide text-ink-muted">
                Trusted by 500+ branches
              </span>
              <div className="flex items-center gap-12 overflow-hidden">
                <div className="marquee-track flex items-center gap-12">
                  {[...logos, ...logos].map((logo, i) => (
                    <div
                      key={`${logo.name}-${i}`}
                      className="flex items-center gap-2 text-ink-muted"
                    >
                      <logo.icon className="h-6 w-6" aria-hidden />
                      <span className="text-sm font-semibold">{logo.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features bento */}
        <section id="features" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
              <Reveal>
                <SectionBadge>Features</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Engineered for efficient reliability
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-ink-muted">
                  Designed with a universal mindset, our platform delivers
                  mathematical precision while presenting a calm, authoritative
                  experience.
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
              <HoverCard className="rounded-2xl md:col-span-2 md:row-span-2">
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-white p-8 shadow-soft">
                  <div>
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                      <Smartphone className="h-6 w-6 text-brand-700" aria-hidden />
                    </div>
                    <h3 className="text-heading-md mb-3 font-display text-ink">
                      Mobile-First Booking
                    </h3>
                    <p className="max-w-md text-ink-muted">
                      Customers join the queue from anywhere — no app download
                      required. Reduces on-site crowding instantly and puts time
                      back in their hands.
                    </p>
                  </div>
                  <div className="mt-8 border-t border-border-warm/50 pt-6">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      {["Web & mobile", "QR check-in", "Real-time updates"].map(
                        (t) => (
                          <span
                            key={t}
                            className="flex items-center gap-1.5 text-brand-700"
                          >
                            <Check className="h-4 w-4" aria-hidden /> {t}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </HoverCard>
              {[
                {
                  icon: LineChart,
                  iconBg: "bg-success-50",
                  iconColor: "text-success-700",
                  title: "AI Wait Predictions",
                  body: "Proprietary algorithm that analyzes historical data and real-time flow for hyper-accurate estimates.",
                },
                {
                  icon: Building2,
                  iconBg: "bg-warn-50",
                  iconColor: "text-warn-700",
                  title: "Multi-Branch Control",
                  body: "Centralize operations across all locations. Dynamic staffing adjustments, global visibility.",
                },
                {
                  icon: BellRing,
                  iconBg: "bg-brand-50",
                  iconColor: "text-brand-700",
                  title: "Live Notifications",
                  body: "Push alerts for queue position changes, estimated wait updates, and service readiness.",
                },
                {
                  icon: BrainCircuit,
                  iconBg: "bg-success-50",
                  iconColor: "text-success-700",
                  title: "Predictive Analytics",
                  body: "Demand forecasting, no-show prediction, and resource optimization powered by machine learning.",
                },
              ].map((f) => (
                <HoverCard key={f.title} className="rounded-2xl">
                  <SpotlightCard className="flex h-full flex-col rounded-2xl border border-border-warm bg-white p-8 shadow-soft">
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${f.iconBg}`}
                    >
                      <f.icon className={`h-6 w-6 ${f.iconColor}`} aria-hidden />
                    </div>
                    <h3 className="text-heading-md mb-3 font-display text-ink">
                      {f.title}
                    </h3>
                    <p className="flex-1 text-ink-muted">{f.body}</p>
                  </SpotlightCard>
                </HoverCard>
              ))}
            </div>
          </div>
        </section>

        {/* Industry solutions */}
        <section id="solutions" className="bg-white py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
              <Reveal>
                <SectionBadge>Solutions</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Built for high-stakes environments
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-ink-muted">
                  Adaptable architecture that scales securely across regulated
                  and high-volume sectors.
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  icon: HeartPulse,
                  title: "Healthcare",
                  body: "HIPAA-compliant workflows. Prioritize patient care, not crowd management.",
                  bg: "from-brand-700 to-brand-950",
                },
                {
                  icon: Landmark,
                  title: "Banking & Finance",
                  body: "Secure, organized service lines with VIP routing for high-value clients.",
                  bg: "from-[#1c2430] to-[#2a3648]",
                },
                {
                  icon: ShoppingBag,
                  title: "Retail & Services",
                  body: "Transform wait time into shopping time with seamless virtual queues.",
                  bg: "from-success-800 to-[#022c22]",
                },
              ].map((s, i) => (
                <Reveal key={s.title} delay={0.1 + i * 0.05}>
                  <div className="group relative h-[360px] cursor-pointer overflow-hidden rounded-2xl">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${s.bg} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div className="grid-pattern absolute inset-0 opacity-20" />
                    <div className="relative z-10 flex h-full flex-col justify-end p-8">
                      <s.icon className="mb-3 h-9 w-9 text-white/80" aria-hidden />
                      <h3 className="mb-2 font-display text-[1.35rem] text-white">
                        {s.title}
                      </h3>
                      <p className="text-sm text-white/70">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-paper-alt/50 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
              <Reveal>
                <SectionBadge>Testimonials</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Trusted by operations leaders
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-ink-muted">
                  Hear from the teams who transformed their service flow with
                  QueueFlow AI.
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  quote:
                    "We cut our average wait time from 22 minutes to 8 minutes in the first month. The AI predictions are uncannily accurate.",
                  name: "Maria Santos",
                  role: "Operations Director, MediCare+",
                },
                {
                  quote:
                    "The multi-branch dashboard gave us visibility we never had. We can now reallocate staff in real-time based on demand.",
                  name: "James Chen",
                  role: "VP of Operations, NexusBank",
                },
                {
                  quote:
                    "Customer satisfaction scores went up 34% after we implemented QueueFlow. People love knowing exactly when they'll be seen.",
                  name: "Sarah Park",
                  role: "CX Lead, AuraRetail",
                },
              ].map((t, i) => (
                <Reveal key={t.name} delay={0.1 + i * 0.05}>
                  <div className="rounded-2xl border border-border-warm bg-white p-8 shadow-soft">
                    <div
                      className="mb-5 flex items-center gap-1"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-[18px] w-[18px] fill-warn-600 text-warn-600"
                          aria-hidden
                        />
                      ))}
                    </div>
                    <p className="mb-6 text-sm italic leading-relaxed text-ink-muted">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800">
                        {t.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink">{t.name}</p>
                        <p className="text-xs text-ink-muted">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
              <Reveal>
                <SectionBadge>How It Works</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Three steps to a better queue
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-ink-muted">
                  From first click to service complete — the most efficient flow
                  your customers will experience.
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
              {[
                {
                  n: "01",
                  title: "Join the queue",
                  body: "Customers scan a QR or tap a link. No app install, no account needed — just select the service and join.",
                },
                {
                  n: "02",
                  title: "Track in real time",
                  body: "Live position updates, accurate wait estimates, and push notifications so they never miss their turn.",
                },
                {
                  n: "03",
                  title: "Get served, faster",
                  body: "Staff see who's next, prepare in advance, and serve faster. Everyone wins when the flow is optimized.",
                },
              ].map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1} className="text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-800 text-white shadow-glow">
                    <span className="font-mono text-xl font-bold">{s.n}</span>
                  </div>
                  <h3 className="text-heading-md mb-3 font-display text-ink">
                    {s.title}
                  </h3>
                  <p className="text-ink-muted">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
              <Reveal>
                <SectionBadge>Pricing</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Simple, transparent pricing
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-ink-muted">
                  Start optimizing your flow today. No hidden fees, no surprise
                  charges.
                </p>
              </Reveal>
            </div>
            <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-6 md:grid-cols-3 lg:gap-8">
              <div className="rounded-2xl border border-border-warm bg-white p-8 shadow-soft transition-all duration-300 hover:shadow-card">
                <h3 className="mb-1 text-lg font-semibold text-ink">Startup</h3>
                <p className="mb-6 text-sm text-ink-muted">For single locations</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-ink">$49</span>
                  <span className="text-sm text-ink-muted">/mo</span>
                </div>
                <ul className="mb-8 space-y-3">
                  {[
                    "1 branch",
                    "Basic mobile check-in",
                    "Standard analytics",
                    "Email support",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-700"
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className="inline-flex w-full items-center justify-center rounded-xl border-[1.5px] border-brand-800 py-3 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                >
                  Start free
                </Link>
              </div>
              <div className="relative rounded-2xl border-2 border-brand-800 bg-white p-8 shadow-elevated">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-800 px-4 py-1 text-xs font-semibold tracking-wide text-white">
                  Most Popular
                </span>
                <h3 className="mb-1 text-lg font-semibold text-ink">Growth</h3>
                <p className="mb-6 text-sm text-ink-muted">
                  For regional operations
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-ink">$149</span>
                  <span className="text-sm text-ink-muted">/mo</span>
                </div>
                <ul className="mb-8 space-y-3">
                  {[
                    "Up to 10 branches",
                    "AI wait predictions",
                    "Advanced reporting",
                    "Priority support",
                    "Custom branding",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-700"
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-brand-800 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
                >
                  Get started
                </Link>
              </div>
              <div className="rounded-2xl border border-border-warm bg-white p-8 shadow-soft transition-all duration-300 hover:shadow-card">
                <h3 className="mb-1 text-lg font-semibold text-ink">
                  Enterprise
                </h3>
                <p className="mb-6 text-sm text-ink-muted">
                  For national networks
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-ink">Custom</span>
                </div>
                <ul className="mb-8 space-y-3">
                  {[
                    "Unlimited branches",
                    "Custom integrations",
                    "Dedicated success manager",
                    "SLA guarantees",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-700"
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className="inline-flex w-full items-center justify-center rounded-xl border-[1.5px] border-brand-800 py-3 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                >
                  Contact sales
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-paper-alt/50 py-24 lg:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <Reveal>
                <SectionBadge>FAQ</SectionBadge>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-heading-lg mb-4 font-display text-ink">
                  Frequently asked questions
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-brand-950 py-24 text-white lg:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <Reveal delay={0.1}>
              <h2 className="text-heading-lg mb-6 font-display">
                Ready to give your customers their time back?
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-body-lg mb-10 text-white/70">
                Join 500+ branches already optimizing their queues with QueueFlow
                AI.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-brand-950 transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  Start free — no card
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-medium text-white/80 transition-all hover:bg-white/10"
                >
                  <MonitorDot className="h-5 w-5" aria-hidden />
                  Book a demo
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-brand-950 text-white/60">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
            <div className="col-span-2">
              <Link href="/" className="mb-4 flex items-center gap-2.5">
                <Waves className="h-7 w-7 text-white" aria-hidden />
                <span className="font-display text-[1.35rem] tracking-tight text-white">
                  QueueFlow AI
                </span>
              </Link>
              <p className="max-w-xs text-sm text-white/40">
                Queue intelligence that respects your time. Bringing mathematical
                precision to service operations worldwide.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Product</h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Features", href: "/#features" },
                  { label: "Pricing", href: "/#pricing" },
                  { label: "Solutions", href: "/#solutions" },
                  { label: "FAQ", href: "/#faq" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Platform</h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Customer app", href: "/customer" },
                  { label: "Staff portal", href: "/staff" },
                  { label: "Admin dashboard", href: "/admin" },
                  { label: "Sign in", href: "/auth/login" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
            <p className="text-sm text-white/40">
              © 2026 QueueFlow AI. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Security"].map((l) => (
                <Link
                  key={l}
                  href="/#"
                  className="text-sm text-white/40 transition-colors hover:text-white"
                >
                  {l}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "QueueFlow AI",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "Queue management and predictive scheduling platform powered by AI.",
              offers: {
                "@type": "AggregateOffer",
                lowPrice: "49",
                priceCurrency: "USD",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "QueueFlow AI",
              url: "https://queueflow.ai",
              logo: "https://queueflow.ai/og-image.png",
              description:
                "AI-powered queue management and predictive scheduling platform.",
              foundingDate: "2025",
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.a,
                },
              })),
            },
          ]),
        }}
      />
    </>
  );
}
