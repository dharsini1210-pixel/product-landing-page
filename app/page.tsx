'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BatteryCharging,
  Bluetooth,
  Cable,
  Check,
  ChevronDown,
  Headphones,
  Menu,
  Mic,
  Package,
  ShieldCheck,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';

const features = [
  {
    icon: Volume2,
    metric: 'Up to -48 dB',
    title: 'Adaptive Hybrid ANC',
    description:
      'Dual feedforward and feedback microphones sample ambient noise 48,000 times per second to silence commutes, cabin hum, and busy workspaces.',
  },
  {
    icon: Headphones,
    metric: '40mm Custom',
    title: 'Bio-Cellulose Acoustic Drivers',
    description:
      'Lightweight, rigid diaphragms paired with neodymium magnets deliver tight sub-bass, natural midrange clarity, and crisp highs.',
  },
  {
    icon: BatteryCharging,
    metric: '60h + Fast USB-C',
    title: 'Extended Endurance & Quick Boost',
    description:
      'Up to 60 hours of wireless playback with ANC off (42 hours with ANC on). A 10-minute USB-C charge unlocks 6 hours of listening.',
  },
  {
    icon: Bluetooth,
    metric: 'BT 5.4 Multipoint',
    title: 'Dual-Device Seamless Switching',
    description:
      'Stay paired to your laptop and phone at once—take an incoming call or switch media sources automatically with zero re-pairing.',
  },
  {
    icon: Mic,
    metric: '6-Mic AI Beamforming',
    title: 'Studio-Grade Voice Isolation',
    description:
      'Dedicated voice pickup mics and neural noise suppression keep your speech clear even in windy streets or crowded cafes.',
  },
  {
    icon: ShieldCheck,
    metric: '245g Ergonomic',
    title: 'All-Day Pressure-Free Fit',
    description:
      'Balanced headband tension, articulated yokes, and slow-rebound memory-foam cushions prevent fatigue during long sessions.',
  },
];

const inboxItems = [
  {
    icon: Headphones,
    item: 'AeroPulse Pro Headphones',
    detail: 'Pre-fitted with breathable memory-foam ear cushions',
  },
  {
    icon: Package,
    item: 'Molded Hard-Shell Travel Case',
    detail: 'Crush-resistant exterior with inner accessory pocket',
  },
  {
    icon: Cable,
    item: 'Braided USB-C Charging Cable',
    detail: 'Supports 10-minute rapid charge & data/audio sync',
  },
  {
    icon: ShieldCheck,
    item: '3.5mm Audio Cable & Warranty Card',
    detail: 'Wired fallback option + 2-year hardware coverage guide',
  },
];

const pricingPlans = [
  {
    name: 'AeroPulse Lite',
    tag: 'Everyday Essential',
    price: '₹11,999',
    subtext: 'Inclusive of GST • No-cost EMI available',
    description: 'Clean wireless ANC audio for daily travel, study, and focus.',
    highlighted: false,
    cta: 'Select AeroPulse Lite',
    perks: [
      'Up to -40 dB Active Noise Cancellation',
      '45-hour battery life with USB-C fast charging',
      'Soft woven travel pouch & 3.5mm audio cable',
      '1-year manufacturer warranty',
    ],
  },
  {
    name: 'AeroPulse Pro',
    tag: 'Flagship Choice',
    price: '₹19,999',
    subtext: 'Inclusive of GST • Free express delivery',
    description: 'Full-featured adaptive ANC, spatial soundstage, and premium carry kit.',
    highlighted: true,
    cta: 'Order AeroPulse Pro',
    perks: [
      'Up to -48 dB Adaptive ANC + Smart Transparency',
      '60-hour battery + 10-min fast charge boost',
      'Spatial Audio with dynamic head tracking',
      'Molded hard-shell case + 2-year priority warranty',
    ],
  },
  {
    name: 'AeroPulse Studio Bundle',
    tag: 'Creator & Desk Kit',
    price: '₹24,999',
    subtext: 'Inclusive of GST • Save ₹2,500 on bundle',
    description: 'Built for studio desks and frequent flyers needing wired & wireless versatility.',
    highlighted: false,
    cta: 'Select Studio Bundle',
    perks: [
      'Everything in AeroPulse Pro flagship edition',
      'Precision-machined aluminum desktop stand',
      'USB-C to 3.5mm lossless hi-res DAC cable',
      'Spare pair of breathable cooling ear cushions',
    ],
  },
];

const faqs = [
  {
    question: 'How long does the battery last with ANC turned on vs. off?',
    answer:
      'You get up to 42 hours of continuous playback with Adaptive ANC active, and up to 60 hours with ANC switched off. A quick 10-minute USB-C charge gives about 6 hours of extra listening.',
  },
  {
    question: 'Can I connect AeroPulse Pro to two devices at the same time?',
    answer:
      'Yes. Bluetooth 5.4 Multipoint lets you stay connected to two devices simultaneously—such as your laptop for lectures or meetings and your phone for calls—switching smoothly between them.',
  },
  {
    question: 'What is covered under the warranty and 30-day trial?',
    answer:
      'Every order includes a 30-day home trial across India. AeroPulse Pro also comes with a 2-year hardware warranty covering manufacturing and battery defects.',
  },
  {
    question: 'Does it work wired when the battery runs low?',
    answer:
      'Yes. You can plug in the included 3.5mm audio cable or use USB-C audio to keep listening even if the battery is at 0%.',
  },
];

const colorOptions = [
  {
    name: 'Cloud Silver',
    code: 'AP-SLV-26',
    swatch: 'bg-slate-200 border-slate-400',
    ringGradient: 'from-slate-600 via-slate-500 to-indigo-600',
  },
  {
    name: 'Midnight Matte',
    code: 'AP-MDN-26',
    swatch: 'bg-slate-900 border-slate-900',
    ringGradient: 'from-slate-900 via-indigo-950 to-indigo-600',
  },
  {
    name: 'Sage Mist',
    code: 'AP-SGE-26',
    swatch: 'bg-emerald-200 border-emerald-500',
    ringGradient: 'from-emerald-700 via-teal-600 to-indigo-600',
  },
];

const soundModes = [
  {
    id: 'ANC On',
    label: 'ANC On',
    batteryNote: 'Up to 42 hrs playback',
    statusText: 'Active noise reduction engaged (-48 dB)',
  },
  {
    id: 'Transparency',
    label: 'Transparency',
    batteryNote: 'Up to 46 hrs playback',
    statusText: 'Natural ambient awareness for conversations & traffic',
  },
  {
    id: 'ANC Off',
    label: 'ANC Off',
    batteryNote: 'Up to 60 hrs playback',
    statusText: 'Maximum battery endurance mode',
  },
];

export default function ProductLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [activeSoundMode, setActiveSoundMode] = useState(soundModes[0]);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleOrderClick = (productName: string, price?: string) => {
    setSelectedOrder(
      price
        ? `${productName} • ${selectedColor.name} • ${activeSoundMode.label} (${price})`
        : `${productName} • ${selectedColor.name} • ${activeSoundMode.label} (₹19,999)`
    );
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-950">
      {/* Top Announcement Strip */}
      <div className="border-b border-slate-200/80 bg-slate-950 px-4 py-2 text-center text-xs font-medium text-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          Free insured shipping across India • 30-day home trial • 2-year warranty on Pro
        </span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
              <Headphones className="h-5 w-5" />
            </span>
            <span>
              AeroPulse<span className="text-indigo-600">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">
              Specs
            </a>
            <a href="#inbox" className="hover:text-indigo-600 transition-colors">
              In the Box
            </a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#features"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Explore Specs
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 transition-colors"
            >
              Buy Now
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Specs
            </a>
            <a
              href="#inbox"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              In the Box
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Pricing
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              FAQ
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Order AeroPulse Pro — ₹19,999
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-2xs mb-6">
                <Award className="h-3.5 w-3.5 text-indigo-600" />
                Reference Wireless ANC Series • 2026 Release
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Studio precision without the wire
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">AeroPulse Pro</strong> combines
                custom 40mm bio-cellulose drivers, adaptive noise cancellation up to -48 dB, and
                60-hour battery endurance in a refined, lightweight silhouette.
              </p>

              {/* Color Finish Selector */}
              <div className="mt-7 rounded-2xl border border-slate-200/90 bg-white/80 p-4 max-w-md shadow-2xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-slate-500">
                    Finish Selection
                  </span>
                  <span className="font-semibold text-slate-900">
                    {selectedColor.name}{' '}
                    <span className="font-normal text-slate-400">({selectedColor.code})</span>
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {colorOptions.map((color) => {
                    const active = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-label={`Select ${color.name}`}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 shadow-2xs'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span className={`h-4 w-4 rounded-full border ${color.swatch}`} />
                        <span>{color.name.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTA Row */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-colors"
                >
                  Buy AeroPulse Pro — ₹19,999
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  View Technical Specs
                </a>
              </div>

              {/* Key Performance Metrics */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/90 pt-6">
                <div>
                  <p className="text-2xl font-bold tracking-tight text-slate-900">60 hrs</p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">Max battery life</p>
                </div>
                <div>
                  <p className="text-2xl font-bold tracking-tight text-slate-900">-48 dB</p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">Adaptive ANC peak</p>
                </div>
                <div>
                  <p className="text-2xl font-bold tracking-tight text-slate-900">245 g</p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">Balanced chassis</p>
                </div>
              </div>
            </div>

            {/* Right Hardware Showcase Card + Live Sound Mode Switcher */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl shadow-slate-200/50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Ready to Dispatch
                  </span>
                  <span className="font-mono text-slate-400">{selectedColor.code}</span>
                </div>

                <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50 to-indigo-50/40 px-6 py-8 text-center">
                  <div
                    className={`flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-tr ${selectedColor.ringGradient} text-white shadow-lg shadow-indigo-900/15 transition-all duration-300`}
                  >
                    <Headphones className="h-14 w-14 stroke-[1.65]" />
                  </div>
                  <p className="mt-4 text-base font-bold text-slate-900">
                    AeroPulse Pro • {selectedColor.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-indigo-700">
                    {activeSoundMode.batteryNote}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{activeSoundMode.statusText}</p>
                </div>

                {/* Sound Mode Toggle */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Preview Listening Mode
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
                    {soundModes.map((mode) => {
                      const isSelected = activeSoundMode.id === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveSoundMode(mode)}
                          className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-white text-indigo-700 shadow-2xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <p className="font-semibold text-slate-900">10-Min Rapid Charge</p>
                    <p className="mt-0.5 text-slate-500">Up to 6 hours playback</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <p className="font-semibold text-slate-900">2-Year Coverage</p>
                    <p className="mt-0.5 text-slate-500">Hardware protection plan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-slate-200/80 py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Engineering & Acoustics
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built for acoustic accuracy and daily reliability
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              Tuned for balanced warmth, separation, and zero ear fatigue from morning standups to
              late-night sessions.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 hover:border-indigo-200 hover:bg-white hover:shadow-md hover:shadow-slate-200/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {feature.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's in the Box Section */}
      <section id="inbox" className="border-t border-slate-200/80 py-16 sm:py-20 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              What&apos;s in the Box
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Everything included to start listening right away
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {inboxItems.map((entry) => {
              const Icon = entry.icon;
              return (
                <div
                  key={entry.item}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">{entry.item}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{entry.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing / Editions Section */}
      <section id="pricing" className="border-t border-slate-200/80 py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Editions & Pricing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Transparent pricing across every edition
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              All prices in Indian Rupees (₹). Every order includes complimentary shipping and a
              30-day return window.
            </p>
          </div>

          {selectedOrder && (
            <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-indigo-200 bg-indigo-50/90 px-5 py-3.5 text-center text-sm text-indigo-950 shadow-2xs">
              Selected <strong className="font-semibold">{selectedOrder}</strong> — ready in your
              order summary.
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-all ${
                  plan.highlighted
                    ? 'border-indigo-600 bg-white shadow-xl shadow-indigo-100/80 ring-1 ring-indigo-600/10'
                    : 'border-slate-200/90 bg-white hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        plan.highlighted
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {plan.tag}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold tracking-tight text-slate-900">
                        {plan.price}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        One-Time
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{plan.subtext}</p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleOrderClick(plan.name, plan.price)}
                  className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                    plan.highlighted
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/20'
                      : 'border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-slate-200/80 py-20 sm:py-24 bg-slate-50/70">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Common questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section id="cta" className="border-t border-slate-200/80 py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-8 sm:p-12 text-center text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
              AeroPulse Pro • {selectedColor.name} • {activeSoundMode.label}
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight">
              Experience quiet on your terms
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-300">
              Reserve your AeroPulse Pro today for ₹19,999 with complimentary insured delivery and a
              30-day risk-free trial.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleOrderClick('AeroPulse Pro', '₹19,999')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-400 transition-colors cursor-pointer"
              >
                Order Now — ₹19,999
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/10 transition-colors"
              >
                Compare All 3 Editions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-slate-50 py-8 text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-medium text-slate-700">
            AeroPulse Audio • Precision Wireless Headphones
          </p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-indigo-600 transition-colors">
              Specs
            </a>
            <a href="#inbox" className="hover:text-indigo-600 transition-colors">
              In the Box
            </a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}