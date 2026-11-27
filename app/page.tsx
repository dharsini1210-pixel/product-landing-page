'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant Edge Deployments',
    description:
      'Push your changes and ship globally in seconds with zero downtime and automatic preview links.',
  },
  {
    icon: Layers,
    title: 'Unified Team Workflows',
    description:
      'Keep specs, pull requests, and release milestones in one fast workspace without context switching.',
  },
  {
    icon: Cpu,
    title: 'Real-Time Performance Insights',
    description:
      'Spot slow endpoints, bundle spikes, and bottlenecks early with clear live telemetry.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    description:
      'Role-based access, encrypted secrets, and audit logs built in from day one.',
  },
  {
    icon: Code2,
    title: 'API & CLI First',
    description:
      'Automate repetitive tasks from your terminal or integrate directly with your existing stack.',
  },
  {
    icon: Sparkles,
    title: 'Smart Release Notes',
    description:
      'Turn merged commits into clean, readable release summaries for your team and users.',
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'For students, indie builders, and side projects getting started.',
    highlighted: false,
    cta: 'Start for Free',
    perks: [
      'Up to 3 active projects',
      '100 GB monthly bandwidth',
      'Community support',
      'Automatic SSL & previews',
    ],
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For growing teams shipping production apps every day.',
    highlighted: true,
    cta: 'Start 14-Day Free Trial',
    perks: [
      'Unlimited projects & seats',
      '1 TB monthly bandwidth',
      'Real-time performance insights',
      'Priority email & chat support',
    ],
  },
  {
    name: 'Scale',
    price: '$79',
    period: '/month',
    description: 'For larger organizations needing custom controls and SLAs.',
    highlighted: false,
    cta: 'Contact Sales',
    perks: [
      'Everything in Pro',
      'Custom SSO & audit logs',
      'Dedicated environment clusters',
      '99.99% uptime SLA',
    ],
  },
];

export default function ProductLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleCtaClick = (planName: string) => {
    setSelectedPlan(planName);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/25">
              <Zap className="h-5 w-5" />
            </span>
            <span>PulseFlow</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#cta" className="hover:text-white transition-colors">
              Get Started
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#pricing"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-white transition-colors"
            >
              View Plans
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
            >
              Try Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-200 hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white"
            >
              Features
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white"
            >
              Pricing
            </a>
            <a
              href="#cta"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl bg-indigo-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-500"
            >
              Start for Free
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute inset-x-0 -top-24 flex justify-center">
          <div className="h-72 w-[36rem] rounded-full bg-indigo-600/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300 mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Now with Instant Edge Previews & Live Telemetry
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ship faster software with a calmer workflow
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            PulseFlow brings deployments, team updates, and performance tracking into one
            focused workspace—so your team spends less time wrangling tools and more time
            building.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition-colors"
            >
              Start Building Free
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Explore Features
            </a>
          </div>

          {/* Quick Metrics Strip */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 text-left">
            <div>
              <p className="text-2xl font-bold text-white">&lt; 45ms</p>
              <p className="text-xs text-slate-400 mt-0.5">Global edge response time</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">12,000+</p>
              <p className="text-xs text-slate-400 mt-0.5">Active engineering teams</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">99.99%</p>
              <p className="text-xs text-slate-400 mt-0.5">Historical release reliability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Features
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything you need from commit to production
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base">
              Thoughtful defaults and clean controls designed for both solo developers and
              multi-squad teams.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-slate-800/80 py-20 sm:py-24 bg-slate-900/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Pricing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple, transparent plans
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base">
              Start free and upgrade only when your projects and team scale up.
            </p>
          </div>

          {selectedPlan && (
            <div className="mx-auto mt-6 max-w-xl rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-3 text-center text-sm text-indigo-200">
              Selected <span className="font-semibold text-white">{selectedPlan}</span> plan —
              ready to continue onboarding!
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-colors ${
                  plan.highlighted
                    ? 'border-indigo-500 bg-slate-900 shadow-xl shadow-indigo-950/40'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-medium text-white">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-400">{plan.period}</span>
                  </div>

                  <p className="mt-2 text-sm text-slate-400">{plan.description}</p>

                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-indigo-400 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleCtaClick(plan.name)}
                  className={`mt-8 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    plan.highlighted
                      ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                      : 'border border-slate-700 bg-slate-800/70 text-white hover:bg-slate-800'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section id="cta" className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 sm:p-12">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to streamline your next release?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-400">
              Launch your first workspace in under two minutes with no credit card required.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleCtaClick('Free Workspace')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                Create Free Account
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>PulseFlow — Built with Next.js & Tailwind CSS</p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-300 transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-slate-300 transition-colors">
              Pricing
            </a>
            <a href="#cta" className="hover:text-slate-300 transition-colors">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}