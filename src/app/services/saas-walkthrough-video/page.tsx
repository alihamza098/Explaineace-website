import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  MonitorPlay,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Zap,
  HelpCircle,
  Play,
  Layers,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { CTA } from "@/components/CTA";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "SaaS Walkthrough Video Service",
  description:
    "SaaS walkthrough video service & product demos. 4K recording, 3D zooms, cursor smoothing & studio voiceover. Packages from $314 until 31 Dec 2026 (regular $449).",
  alternates: {
    canonical: "https://explainerace.com/services/saas-walkthrough-video",
  },
  openGraph: {
    title: "SaaS Walkthrough Video Service | EXPLAINERACE",
    description:
      "SaaS walkthrough video service & product demos. 4K recording, 3D zooms, cursor smoothing & studio voiceover. Packages from $314 until 31 Dec 2026 (regular $449).",
    url: "https://explainerace.com/services/saas-walkthrough-video",
    type: "website",
    images: [
      {
        url: "https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg",
        width: 1280,
        height: 720,
        alt: "SaaS Walkthrough Video Service - EXPLAINERACE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Walkthrough Video Service | EXPLAINERACE",
    description:
      "SaaS walkthrough video service & product demos. 4K recording, 3D zooms, cursor smoothing & studio voiceover. Packages from $314 until 31 Dec 2026 (regular $449).",
    images: ["https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg"],
  },
};

const faqs = [
  {
    q: "What makes a dedicated SaaS walkthrough video service different from general video editing?",
    a: "Generalist video editors treat software like generic footage—cutting arbitrarily and leaving tiny desktop menus impossible to read on mobile screens. A dedicated SaaS walkthrough video service understands software ergonomics: we frame the exact UI hierarchy, apply custom 150%–200% focal zooms onto active inputs, smooth erratic cursor jitter with bezier curves, and sync narration directly to micro-interactions.",
  },
  {
    q: "How much does a SaaS product demo video cost?",
    a: "During the 30% sale until 31 Dec 2026, campaign packages start at $314 (regular $449) for Feature Demo with 7 finished files, Product Launch is $524 (regular $749) with 10 files, and Launch + Onboarding is $839 (regular $1,199) with 18 files. A single 60-second walkthrough on its own is $244 on sale (regular $349), including 4K screen recording, dynamic 3D focal zooms, cursor smoothing and studio voiceover. Packages deliver in 2–5 business days; the full breakdown is on the pricing page.",
  },
  {
    q: "Do I need to supply a finished script before commissioning a SaaS walkthrough?",
    a: "Not at all. While you are welcome to provide bullet points or an internal outline, we can draft a concise, benefit-driven narration script directly from your website, feature documentation, or sandbox test environment.",
  },
  {
    q: "How do you protect sensitive company or user data during recording?",
    a: "We always recommend using a staging environment or dummy test account populated with realistic sample data. In addition, we apply pixel-level motion-tracked blurs, privacy masks, and synthetic text overlays during post-production so confidential data is not exposed in the finished film.",
  },
  {
    q: "What is the typical turnaround time for a 60-second SaaS walkthrough?",
    a: "Most 60 to 90-second SaaS walkthroughs are delivered within 48 to 72 hours for first-cut review. Two dedicated rounds of revisions are included to fine-tune pacing, zoom targets, and audio balancing.",
  },
  {
    q: "What is the difference between a SaaS walkthrough and an explainer video?",
    a: "A walkthrough shows your real product interface being used — the actual dashboard, workflow and clicks — so buyers can judge the software itself. Our explainer video describes the problem and outcome using your real interface, rebuilt or captured cleanly, before going deep into workflow steps. Choose a walkthrough when the interface is the proof (launches, feature releases, onboarding); choose an explainer when the idea needs explaining before anyone sees the product. Our explainer video production service covers that format, and campaign packages can combine both.",
  },
  {
    q: "Do you include captions for sound-off viewing?",
    a: "Yes. Ask for captions when you brief us and we will include a captioned version for social and landing-page placements, so the walkthrough still makes sense with the sound off.",
  },
  {
    q: "What video formats and commercial rights are included?",
    a: "Every project includes master 4K / 1080p 60FPS MP4 files, web-optimized low-latency embeds, optional YouTube timestamp chapters, and 100% full commercial broadcast rights with no ongoing licensing fees.",
  },
];

export default function SaasWalkthroughVideoPage() {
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

  const relevantProjects = ["orbitra-one-saas-promo", "zestbrief-ai-meeting-saas", "prim-automation"]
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
            <span className="text-accent-lime font-medium">SaaS Walkthrough Video</span>
          </nav>

          {/* Hero Section */}
          <div className="max-w-4xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-lime/10 border border-accent-lime/25 text-accent-lime text-xs font-semibold uppercase tracking-wider mb-4">
              <MonitorPlay className="w-3.5 h-3.5 text-accent-cyan" />
              <span>SaaS Walkthrough Video Service & Product Demos</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              SaaS Walkthrough Video Service
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Turn complex platforms into clear video walkthroughs that show the real interface at work. A single 60-second walkthrough is $244 until 31 Dec 2026 (regular $349), first cut in 48–72 hours, with 4K capture, focal zooms, cursor smoothing and studio voiceover.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="px-5 py-3 rounded-full bg-accent-lime text-black font-semibold">Start a walkthrough</Link>
              <Link href="/pricing" className="px-5 py-3 rounded-full border border-white/20 text-white font-semibold">Compare packages from $314</Link>
            </div>
          </div>

          {/* Deep Content: 500+ Words Targeted Copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-8 space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Why High-Growth Software Needs a Specialized SaaS Walkthrough Video Service
                </h2>
                <p>
                  When potential customers arrive on your SaaS landing page, they do not want to parse lengthy documentation or sit through a mandatory 30-minute sales qualifying call just to understand what your interface looks like. Modern software buyers want instant proof: they want to see the dashboard, watch the workflow in action, and experience the core &quot;aha!&quot; moment within seconds.
                </p>
                <p>
                  However, raw screen recordings recorded over Zoom or with basic desktop screen capture tools are hard to follow. They suffer from tiny fonts, jerky mouse motions, long pauses while forms load, and zero visual guidance. Viewers get lost in complex navigation sidebars and stop watching before the value lands.
                </p>
                <p>
                  Our specialized <strong>SaaS product demo & walkthrough video service</strong> solves this directly. We re-engineer your software capture in post-production using frame-by-frame 3D camera pan, 150%–200% focal zooms, custom spotlight framing, and bezier-curved cursor stabilization. Every click is emphasized with subtle ripple animations, directing the viewer&apos;s eyes exactly where the magic happens.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  SaaS Product Demo & Walkthrough Videos: Core Production Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent-cyan" />
                      Dynamic 3D Focal Zooms
                    </h3>
                    <p className="text-xs text-slate-300">
                      We zoom dynamically into active buttons, toggle switches, and data charts so mobile visitors never have to squint.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      Stabilized Cursor Physics
                    </h3>
                    <p className="text-xs text-slate-300">
                      Jittery mouse movements are replaced with silky, predictable bezier curves and glowing click ripple accents.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-accent-lime" />
                      Sleek UI Framing & Depth
                    </h3>
                    <p className="text-xs text-slate-300">
                      Browser chrome is framed within dark obsidian canvases, floating drop shadows, and subtle spotlight vignettes.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-surface-card border border-white/[0.06] space-y-2">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Studio Voiceover & Audio Mix
                    </h3>
                    <p className="text-xs text-slate-300">
                      Crystal-clear human studio voiceover narration paired with subtle UI click sound effects and ducked background audio.
                    </p>
                  </div>
                </div>
              </section>
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Walkthrough or Explainer? Picking the Right Format
                </h2>
                <p>
                  A <strong>walkthrough</strong> shows your real interface being used: the dashboard, the workflow, the clicks. It is the right format when buyers need to judge the software itself — a launch film, a feature release, or first-run onboarding. An{" "}
                  <Link href="/services/explainer-video-production" className="text-accent-lime underline">explainer video</Link>{" "}
                  describes the problem and concept with animated graphics, which suits a new category or an idea that needs framing before the product appears. If you need both, the campaign packages on the{" "}
                  <Link href="/pricing" className="text-accent-lime underline">pricing page</Link>{" "}
                  bundle a hero film with social edits instead of commissioning each cut separately.
                </p>
                <p>
                  Two examples show the range. The{" "}
                  <Link href="/work/orbitra-one-saas-promo" className="text-accent-lime underline">Orbitra One case study</Link>{" "}
                  is a 27-second dark-mode launch promo built from custom interface mockups — cloud workspace, analytics dashboards, team collaboration and fast deployments, finished as a 16:9 hero film with a loopable landing-page cut. The{" "}
                  <Link href="/work/zestbrief-ai-meeting-saas" className="text-accent-lime underline">Zestbrief walkthrough</Link>{" "}
                  shows a working workflow end to end: automated meeting transcription, AI executive summaries and action-item sync in 39 seconds. Planning a launch around films like these? The{" "}
                  <Link href="/blog/saas-product-launch-video-checklist" className="text-accent-lime underline">SaaS product launch video checklist</Link>{" "}
                  maps the teaser, hero film, announcement and spotlight cuts in posting order.
                </p>
                <p>
                  To start, send a demo or staging login (or a screen recording), the three to five features that matter most, and your brand assets via the{" "}
                  <Link href="/contact" className="text-accent-lime underline">contact page</Link>.
                  We draft the script from your product and documentation, record and polish the interface, and deliver a first cut for review — a single 60-second walkthrough in 48–72 hours, campaign packages in 2–5 business days.
                </p>
              </section>
            </div>

            {/* Sidebar Pricing & CTA Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-7 rounded-3xl bg-surface-card border border-accent-lime/30 shadow-glow space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-accent-cyan">
                  Single Video · SaaS Walkthrough
                </span>
                <div className="space-y-1">
                  <div className="text-4xl font-extrabold text-white">$244 <span className="text-lg text-slate-500 line-through">$349</span></div>
                  <div className="text-xs text-slate-400">single video · per 60 seconds</div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  High-production SaaS product demo & walkthrough video featuring dynamic zooms, cursor smoothing, UI framing, and studio narration. Prices shown are 30% off until 31 Dec 2026 (regular $349 single; campaign packages from $314 on sale, regular $449, including social edits in 16:9, 1:1 and 9:16). See the{" "}
                  <Link href="/pricing" className="text-accent-lime underline">pricing page</Link>{" "}
                  for every package, or plan a launch with the{" "}
                  <Link href="/blog/saas-product-launch-video-checklist" className="text-accent-lime underline">SaaS product launch video checklist</Link>.
                </p>

                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>4K 60FPS Master MP4 Export</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Dynamic 3D Zooms & Pan</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Studio Voiceover Narration</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>2 Rounds of Revisions Included</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Full Commercial Broadcast Rights</span>
                  </div>
                </div>

                <div className="pt-3 space-y-2.5">
                  <Link
                    href="/contact?package=SaaS%20Walkthrough%20Video"
                    className="w-full py-3 px-4 rounded-xl bg-accent-lime hover:bg-accent-limeHover text-xs font-semibold text-black flex items-center justify-center gap-2 shadow-glow transition-all"
                  >
                    <span>Request Walkthrough Quote</span>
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

              {/* Direct WhatsApp Quick Chat */}
              <div className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] text-xs text-slate-300 space-y-3">
                <div className="font-semibold text-white">Have a specific feature tour in mind?</div>
                <p>Chat directly with Ali on WhatsApp for an immediate assessment of your software demo.</p>
                <a
                  href={siteConfig.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  <span>Chat on WhatsApp (+92 313 9110721) &rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Relevant Portfolio Pieces */}
          <div className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent-lime">
                  Featured Demos
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Recent SaaS Walkthrough Case Studies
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
                Questions About SaaS Walkthrough Videos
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

          {/* Internal Cross Links */}
          <div className="p-6 rounded-2xl bg-surface-card border border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>Also explore other services:</span>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/screencast-tutorials" className="text-accent-lime hover:text-white underline">
                Screencast Video Production Service &rarr;
              </Link>
              <Link href="/services/app-demo-video" className="text-accent-lime hover:text-white underline">
                App Demo Video Service &rarr;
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
