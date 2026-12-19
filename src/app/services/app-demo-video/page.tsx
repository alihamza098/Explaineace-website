import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Smartphone,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  HelpCircle,
  Play,
  Layers,
  Sparkles,
} from "lucide-react";
import { CTA } from "@/components/CTA";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "App Demo Video Service",
  description:
    "App demo video service for iOS & Android: App Store previews, Google Play promos and social cuts. Packages from $314 until 31 Dec 2026 (regular $449).",
  alternates: {
    canonical: "https://explainerace.com/services/app-demo-video",
  },
  openGraph: {
    title: "App Demo Video Service | EXPLAINERACE",
    description:
      "App Store previews, Google Play promos and social cuts for iOS & Android. Packages from $314 until 31 Dec 2026 (regular $449); single demo from $244 (regular $349).",
    url: "https://explainerace.com/services/app-demo-video",
    type: "website",
    images: [
      {
        url: "https://img.youtube.com/vi/kqmPTZOBv9k/maxresdefault.jpg",
        width: 1280,
        height: 720,
        alt: "App Demo Video Service - EXPLAINERACE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "App Demo Video Service | EXPLAINERACE",
    description:
      "App Store previews, Google Play promos and social cuts for iOS & Android. Packages from $314 until 31 Dec 2026 (regular $449); single demo from $244 (regular $349).",
    images: ["https://img.youtube.com/vi/kqmPTZOBv9k/maxresdefault.jpg"],
  },
};

const faqs = [
  {
    q: "What is included in your app demo video service?",
    a: "Our app demo video service includes high-resolution screen recordings inside realistic 3D smartphone frames (iPhone & Android), animated touch gesture indicators (taps, swipes, pinches, long presses), kinetic typography callouts, studio voiceover narration, and App Store / Google Play compliant exports.",
  },
  {
    q: "Can you produce mobile app promo videos for social ads and App Store Previews?",
    a: "Yes — but they are three different deliverables. An Apple App Store preview is a short portrait video captured from the real app experience and shown on your App Store product page. A Google Play promo video is a YouTube-hosted video shown on your Play listing, usually landscape. A social cut has no store rules: it is built for the feed, with a fast hook and burned-in captions. We plan which of the three you need before production, because one export rarely satisfies all three placements well.",
  },
  {
    q: "Do you create saas onboarding video service assets for mobile & tablet apps?",
    a: "Yes. Our app onboarding & feature walkthrough videos guide first-time mobile users through critical permission prompts, push notification opt-ins, biometric logins, and initial workspace creation, so the first session explains itself instead of relying on trial and error.",
  },
  {
    q: "How do you capture native mobile app screens with high fidelity?",
    a: "We record direct native screen captures using high-framerate iOS and Android dev sandboxes. This prevents compression artifacts, laggy swipes, or resolution drops often seen when using web-based emulators.",
  },
  {
    q: "How much does a mobile app demo video cost?",
    a: "Campaign packages start at $314 on sale until 31 Dec 2026 (regular $449) and include a master video plus social edits in 16:9, 1:1 and 9:16 — 7 to 18 finished files depending on the package, delivered in 2–5 business days. A single app demo or mobile walkthrough on its own starts at $244 on sale (regular $349) per 60 seconds. A 3D exploded-interface promo like the Bloom film is quoted by scope, because the layer work depends on how many screens need rebuilding.",
  },
  {
    q: "What assets do I need to supply to begin?",
    a: "You can provide a TestFlight build, Android APK, Figma prototype link, or a raw screen recording from your phone. We can frame and reconstruct the interface from there.",
  },
];

export default function AppDemoVideoPage() {
  const faqSchema = {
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
  };

  const relevantProjects = ["bloom-3d-app-promo", "voyalo-travel-app-demo", "caremint-telehealth-booking-app"]
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="pt-28 sm:pt-36 pb-24 relative overflow-hidden">
        {/* Ambient lighting */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent-lime/10 blur-[140px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-accent-lime font-medium">App Demo Video Service</span>
          </nav>

          {/* Hero Section */}
          <div className="max-w-4xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-lime/10 border border-accent-lime/25 text-accent-lime text-xs font-semibold uppercase tracking-wider mb-4">
              <Smartphone className="w-3.5 h-3.5 text-accent-cyan" />
              <span>App Demo Video Service & Mobile App Promos</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              App Demo Video Service
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Screen demonstrations and mobile app promo videos for iOS and Android products — App Store previews, Google Play promos and social cuts, each planned for where it will actually be shown. Featuring 3D device frames, responsive touch gesture animations, and app onboarding & feature walkthrough videos.
            </p>
          </div>

          {/* Deep Content: 500+ Words Targeted Copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-8 space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Why Mobile Apps Require a Specialized App Demo Video Service
                </h2>
                <p>
                  Capturing mobile applications is fundamentally different from desktop screen recording. On mobile devices, user interaction occurs through fingers and gestures—taps, swipes, pinch-to-zoom, and haptic feedback. If you simply record a mobile screen and upload it as a flat video, viewers have no idea where the user tapped or why a new screen opened.
                </p>
                <p>
                  Our specialized <strong>mobile app promo video service</strong> elevates mobile screen recordings by placing them inside photorealistic 3D titanium iPhone and Android device frames. We add visual gesture pulses, ripple feedback rings on every tap, and fluid swipe trails that mimic natural hand interactions.
                </p>
                <p>
                  Beyond marketing promos, we provide a complete <strong>saas onboarding video service</strong> and mobile feature guide solution. By guiding new app install users through biometric verification, permission dialogs, and initial workspace customization, the first session stops depending on guesswork.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Mobile App Demo & Promo Video Formats
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent-cyan" />
                      App Store & Google Play Previews
                    </h3>
                    <p className="text-xs text-slate-300">
                      Compliant 30-second app previews with portrait aspect ratios, zero device hands, and punchy caption cards.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      Touch Gestures & Haptic Visuals
                    </h3>
                    <p className="text-xs text-slate-300">
                      Animated tap ripples, swipe paths, and long-press highlights show exactly how users navigate your mobile UX.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-accent-lime" />
                      App Onboarding & Feature Walkthrough Videos
                    </h3>
                    <p className="text-xs text-slate-300">
                      Step-by-step mobile activation tours embedded in your in-app onboarding flow or welcome email sequence.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      3D Device Frames & Floating Layers
                    </h3>
                    <p className="text-xs text-slate-300">
                      Showcase multi-screen depth, floating widgets, and dynamic camera orbits for maximum social ad engagement.
                    </p>
                  </div>
                </div>
              </section>
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  App Store Preview, Google Play Promo, or Social Cut?
                </h2>
                <p>
                  These three placements look similar and obey different rules, so we decide the placement before we design a single frame. One export stretched across all three usually satisfies none of them well.
                </p>
                <div className="space-y-3">
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white">Apple App Store preview</h3>
                    <p className="text-xs text-slate-300">
                      Shown on your App Store product page, in portrait, up to 30 seconds. It must show the real app experience — captured screens and genuine workflows, not a concept film — so the edit is built around your strongest in-app moments, readable at thumbnail size, with no reliance on sound. Our <Link href="/blog/app-store-preview-video-guide" className="text-accent-lime hover:text-white underline">App Store preview video guide</Link> covers what to put in those 30 seconds.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white">Google Play promo video</h3>
                    <p className="text-xs text-slate-300">
                      A YouTube-hosted video shown on your Google Play listing, normally landscape. Because it lives on YouTube as well as the store page, it can carry a fuller story — problem, core workflow, payoff — and double as the film on your landing page. It still has to sell the app, not the brand film around it.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white">Social cut (Reels, TikTok, Shorts, ads)</h3>
                    <p className="text-xs text-slate-300">
                      No store rules — built for the feed. Vertical 9:16, one hook in the first two seconds, burned-in captions because most viewers start muted, and one workflow or result rather than a feature list. This is where 3D exploded-interface work like the <Link href="/work/bloom-3d-app-promo" className="text-accent-lime hover:text-white underline">Bloom promo</Link> earns its place: motion first, explanation second.
                    </p>
                  </div>
                </div>
                <p>
                  Most launches need the store asset plus social cuts, which is exactly how our packages are built: one master film, then social edits in 16:9, 1:1 and 9:16. See <Link href="/pricing" className="text-accent-lime hover:text-white underline">fixed package pricing</Link> — from $314 on sale until 31 Dec 2026 (regular $449), delivered in 2–5 business days — or read <Link href="/blog/how-to-brief-a-video-studio" className="text-accent-lime hover:text-white underline">what to prepare before production</Link>.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Three App Films, Three Different Jobs
                </h2>
                <p>
                  <Link href="/work/bloom-3d-app-promo" className="text-accent-lime hover:text-white underline">Bloom (0:20)</Link> is the social-first end of the range: the interface separates into floating 3D layers so the app itself becomes the hook. <Link href="/work/voyalo-travel-app-demo" className="text-accent-lime hover:text-white underline">Voyalo (0:37)</Link> is a travel-app demo built around one job — pack, tap, go — showing the checklist and itinerary flow rather than every feature. <Link href="/work/caremint-telehealth-booking-app" className="text-accent-lime hover:text-white underline">Caremint (0:31)</Link> shows a trust-sensitive booking flow in three taps: find a doctor, book, consult. Same studio, three placements, three structures.
                </p>
              </section>
            </div>

            {/* Sidebar Pricing Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-7 rounded-3xl bg-surface-card border border-accent-lime/30 shadow-glow space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-accent-cyan">
                  Single Video · App Demo
                </span>
                <div className="space-y-1">
                  <div className="text-4xl font-extrabold text-white">From $244 <span className="text-lg text-slate-500 line-through">$349</span></div>
                  <div className="text-xs text-slate-400">single video · per finished video · 30% off until 31 Dec 2026</div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Professional mobile app walkthrough or promo with 3D device framing, gesture animations, and vertical/landscape sizing. Campaign packages from $314 on sale until 31 Dec 2026 (regular $449) include it plus social edits for every screen, delivered in 2–5 business days.
                </p>

                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>3D Smartphone Mockup (iOS / Android)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Touch Gesture & Tap Animations</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Vertical 9:16 & Landscape 16:9 Exports</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Studio Voiceover & Sound Design</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Full Commercial & App Store Rights</span>
                  </div>
                </div>

                <div className="pt-3 space-y-2.5">
                  <Link
                    href="/contact?package=App%20Demo%20Video"
                    className="w-full py-3 px-4 rounded-xl bg-accent-lime hover:bg-accent-limeHover text-xs font-semibold text-black flex items-center justify-center gap-2 shadow-glow transition-all"
                  >
                    <span>Request App Demo Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="w-full py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-slate-300 flex items-center justify-center transition-colors"
                  >
                    View All Pricing Tiers &rarr;
                  </Link>
                </div>
              </div>

              {/* Direct Support Notice */}
              <div className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-white">Launching on iOS TestFlight or Google Play?</div>
                <p>We work directly with beta builds, Figma interactive prototypes, or direct mobile screen records.</p>
                <Link href="/contact" className="text-accent-lime hover:text-white underline font-semibold block pt-1">
                  Start Your App Project &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Relevant Mobile Portfolio Pieces */}
          <div className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent-lime">
                  Mobile Demos
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Recent Mobile App Demo Case Studies
                </h2>
              </div>
              <Link
                href="/work"
                className="text-xs sm:text-sm font-semibold text-accent-lime hover:text-accent-lime transition-colors"
              >
                View all 33 portfolio videos &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relevantProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/work/${p.id}`}
                  className="group p-5 rounded-2xl bg-surface-card border border-white/[0.06] hover:border-accent-lime/40 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent-lime/15 text-accent-lime">
                      {p.category}
                    </span>
                    <h3 className="font-semibold text-base text-white group-hover:text-accent-lime transition-colors mt-2.5 line-clamp-1">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                  <span className="mt-4 text-[11px] text-accent-lime font-medium inline-flex items-center gap-1">
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-lime">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Questions About App Demo Videos
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2"
                >
                  <h3 className="text-base font-semibold text-white flex items-start gap-2.5">
                    <HelpCircle className="w-4 h-4 text-accent-lime shrink-0 mt-0.5" />
                    <span>{f.q}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6.5">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cross Links */}
          <div className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>Explore other specialized services:</span>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/saas-walkthrough-video" className="text-accent-lime hover:text-white underline">
                SaaS Walkthrough Video Service &rarr;
              </Link>
              <Link href="/services/screencast-tutorials" className="text-accent-lime hover:text-white underline">
                Screencast Video Production Service &rarr;
              </Link>
              <Link href="/services/ai-ugc-ads" className="text-accent-lime hover:text-white underline">
                AI UGC & Product Ads &rarr;
              </Link>
              <Link href="/services/explainer-video-production" className="text-accent-lime hover:text-white underline">
                Explainer Video Production Service &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CTA />
    </>
  );
}
