import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  MonitorPlay,
  Video,
  Smartphone,
  Bot,
  Clapperboard,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { valueAddItems } from "@/data/services";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Video Services for SaaS & Software Teams",
  description:
    "SaaS walkthroughs, screencast tutorials, mobile app demos, and AI UGC ads. Campaign packages from $314; single videos from $137.",
  alternates: {
    canonical: "https://explainerace.com/services",
  },
  openGraph: {
    title: "Video Services for SaaS & Software Teams | EXPLAINERACE",
    description:
      "SaaS walkthroughs, screencast tutorials, mobile app demos, and AI UGC ads. Campaign packages from $314; single videos from $137.",
    url: "https://explainerace.com/services",
    type: "website",
    images: [
      {
        url: "https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg",
        width: 1280,
        height: 720,
        alt: "Video Services for SaaS & Software Teams - EXPLAINERACE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Video Services for SaaS & Software Teams | EXPLAINERACE",
    description:
      "SaaS walkthroughs, screencast tutorials, mobile app demos, and AI UGC ads. Campaign packages from $314; single videos from $137.",
    images: ["https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg"],
  },
};

const serviceCards = [
  {
    title: "SaaS Walkthrough & Product Demo Videos",
    slug: "/services/saas-walkthrough-video",
    icon: MonitorPlay,
    badge: "Most Popular",
    price: "Single video · $244 / 60s · 30% OFF",
    description:
      "Turn complex platforms into intuitive, high-converting video walkthroughs with 3D camera zooms, stabilized cursor tracks, spotlight framing, and studio voiceover narration.",
    keywords: "SaaS walkthrough video service, SaaS product demo video service",
    highlights: [
      "Dynamic 3D zooms & pan on key UI moments",
      "Stabilized bezier cursor smoothing & click ripple rings",
      "Studio voiceover narration & professional sound mix",
      "100% full commercial rights & 4K master delivery",
    ],
  },
  {
    title: "Screencast Video Production Service",
    slug: "/services/screencast-tutorials",
    icon: Video,
    badge: "Fast 24-48h Delivery",
    price: "Single video · $137 / 60s · 30% OFF",
    description:
      "Clear, straightforward screen recording tutorials without fancy animations. Focused on pure instructional clarity, ease of following, and rapid turnaround for help academies and SOPs.",
    keywords: "Screencast video production service, screencast video service",
    highlights: [
      "Native 1080p / 4K crisp screen recording",
      "Synchronized studio voiceover narration",
      "Essential focal zooms on key inputs & settings",
      "Volume batch discounts on multi-video series",
    ],
  },
  {
    title: "App Demo & Mobile Promo Video Service",
    slug: "/services/app-demo-video",
    icon: Smartphone,
    badge: "iOS & Android",
    price: "Single video · from $244 · 30% OFF",
    description:
      "Flawless screen demonstrations for iOS, Android, and responsive web applications with realistic touch interactions, 3D device framing, and App Store preview sizing.",
    keywords: "App demo video service, mobile app promo video service",
    highlights: [
      "Realistic touch gesture & tap animations",
      "3D device mockup frames (iPhone & Android)",
      "App Store & Google Play preview compliance",
      "App onboarding & feature walkthrough videos",
    ],
  },
  {
    title: "AI UGC & Product Ad Videos",
    slug: "/services/ai-ugc-ads",
    icon: Bot,
    badge: "Paid Social Creative",
    price: "$140 – $210 / ad · 30% OFF",
    description:
      "High-converting short-form ad creatives combining hyper-realistic AI avatars, dynamic product motion, viral hooks, and native social kinetic captions for TikTok, Meta Reels, and Shorts.",
    keywords: "Human-first creative testing, rapid ad hook iterations",
    highlights: [
      "Hyper-realistic AI presenters & talking heads",
      "Dynamic 3D product motion & UI highlights",
      "3-second opening hook variations for A/B testing",
      "Vertical 9:16 & 16:9 deliverables with full ad rights",
    ],
  },
  {
    title: "Explainer Video Production Service",
    slug: "/services/explainer-video-production",
    icon: Clapperboard,
    badge: "Single video · $244 / 60s · 30% OFF",
    price: "Single video · $244 / 60s · 30% OFF",
    description:
      "A 60 to 90 second animated explainer that makes one product or idea simple: script, storyboard, animation, studio voiceover, and captions, delivered in 48 to 72 hours.",
    keywords: "Explainer video production service, animated explainer video service",
    highlights: [
      "Script and storyboard approved before animation starts",
      "2D animation, motion graphics, or screencast hybrid",
      "Studio voiceover narration & captions included",
      "Single-video rate $244 with 2 revision rounds & full rights",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent-lime">
            Specialized Video Production Services
          </span>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Video Services for SaaS & Software Teams
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Campaign packages from $314 bundle your launch film with social edits for every screen — or order a single video from $137. Whether you need a high-converting homepage product walkthrough, an onboarding screencast series, a mobile app demo, or high-velocity AI UGC ads, there is a format built for it.
          </p>
        </div>

        {/* 4 Dedicated Service Hub Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {serviceCards.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                className="p-8 sm:p-10 rounded-3xl bg-surface-card border border-white/[0.08] shadow-card hover:border-accent-lime/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-lime/10 border border-accent-lime/25 text-accent-lime text-xs font-semibold uppercase tracking-wider">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{service.badge}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      {service.price}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-accent-lime transition-colors">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-white/[0.06] space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Key Highlights:
                    </h3>
                    <ul className="space-y-2">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center justify-between">
                  <Link
                    href={service.slug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-black bg-accent-lime hover:bg-accent-limeHover px-6 py-3 rounded-full shadow-glow transition-all"
                  >
                    <span>Explore Service Page</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    View Rates &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Foundation */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-lime">
              Technical Foundation
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Every package includes full post-production tooling.
            </h2>
            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
              No hidden fees for cursor smoothing, subtitle files, or high-definition framing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valueAddItems.map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] hover:border-accent-lime/30 transition-all"
              >
                <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{val.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTA />
    </div>
  );
}
