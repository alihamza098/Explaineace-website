import React from "react";
import { Star, ShieldCheck, Award, ExternalLink, Users, CreditCard, CheckCircle2, Quote } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";

// Client quotes reused verbatim from the case pages (src/data/projects.ts
// "testimonial" fields) — quote + author + role exactly as published.
const HOMEPAGE_TESTIMONIALS = [
  {
    quote:
      "Orbitra One needed to look authoritative and premium from day one. Ali delivered an immaculate dark-mode showpiece.",
    author: "David Sterling",
    role: "Co-Founder & CEO, Orbitra One",
  },
  {
    quote:
      "The 3D exploded layers made our app look like a Silicon Valley flagship release. Incredible motion craft and turnaround.",
    author: "Marcus Vance",
    role: "Lead Product Designer, Bloom",
  },
  {
    quote:
      "Rapid delivery, perfectly synced audio transients, and bold typographic timing. Ali nailed the exact modern fintech vibe.",
    author: "Elena Rostova",
    role: "Head of Growth, Penny",
  },
];

export const TrustBlock: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale" className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-b from-surface-card to-surface-subtle border border-white/[0.08] shadow-2xl relative">
          {/* Subtle glow inside card */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-600/10 blur-[100px] pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Platform Track Record</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Trusted by clients who need clarity.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Clear communication, technical accuracy, and flexible payment workflows. Work with Ali through verified platforms or direct escrow contracts with zero friction.
              </p>

              {/* Verified Profiles & Contract CTAs */}
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={siteConfig.fiverr.gigUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 px-4 py-2.5 rounded-full transition-all duration-200 group"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Order on Fiverr Gig</span>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                </a>

                <a
                  href={siteConfig.fiverrProfiles[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] px-4 py-2.5 rounded-full transition-all duration-200 group"
                >
                  <span>Fiverr (@video_supermacy)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-brand-400" />
                </a>

                <a
                  href={siteConfig.fiverrProfiles[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] px-4 py-2.5 rounded-full transition-all duration-200 group"
                >
                  <span>Fiverr (@explainerace)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-brand-400" />
                </a>
              </div>
            </div>

            {/* Right: Verified Metrics Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Stat 1: 4.8 / 5 Rating */}
              <div className="p-6 rounded-2xl bg-surface/90 border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-amber-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < 4
                            ? "fill-amber-400 text-amber-400"
                            : "fill-amber-400/70 text-amber-400/70"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    <CountUp to={4.8} decimals={1} /> / 5
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Client Rating
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Verified average buyer satisfaction
                  </p>
                </div>
              </div>

              {/* Stat 2: 160 Reviews */}
              <div className="p-6 rounded-2xl bg-surface/90 border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan flex items-center justify-center mb-2">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    <CountUp to={160} />
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Fiverr Reviews
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    100% authentic international clients
                  </p>
                </div>
              </div>

              {/* Stat 3: Upwork Direct & Payoneer Deals */}
              <div className="p-6 rounded-2xl bg-surface/90 border border-white/[0.08] flex flex-col justify-between sm:col-span-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-emerald-400" />
                    <span className="text-base font-bold text-white">
                      Direct Upwork Contract & Payoneer Invoicing
                    </span>
                  </div>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold w-fit">
                    0% Client Fee on Upwork
                  </span>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Avoid high platform commissions! International clients can work via official <strong className="text-white">Upwork Direct Contracts with zero (0%) client fees</strong>, or pay seamlessly via <strong className="text-white">Payoneer</strong> international bank wire and card invoices.
                </p>
              </div>
            </div>
          </div>

          {/* Client testimonials (verbatim from case pages) */}
          <div className="mt-12 pt-8 border-t border-white/[0.06]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HOMEPAGE_TESTIMONIALS.map((t) => (
                <Reveal key={t.author} delay={HOMEPAGE_TESTIMONIALS.indexOf(t) * 120} variant="scale" className="h-full">
                  <blockquote className="h-full p-5 rounded-2xl bg-surface/90 border border-white/[0.08] flex flex-col justify-between gap-4">
                    <div>
                      <Quote className="w-5 h-5 text-[#D4FF3A] mb-3" aria-hidden="true" />
                      <p className="text-sm text-slate-200 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="text-xs">
                      <span className="block font-semibold text-white">{t.author}</span>
                      <span className="block text-slate-400 mt-0.5">{t.role}</span>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Target Audience Pills (static — the homepage keeps only the
              services marquee above; this strip is not a second ticker) */}
          <div className="mt-10 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-xs uppercase font-semibold tracking-wider text-slate-400 shrink-0">
              Built for teams like:
            </span>
            <div className="flex flex-wrap gap-2">
              {siteConfig.targetAudiences.map((audience) => (
                <span
                  key={audience}
                  className="text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full"
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
