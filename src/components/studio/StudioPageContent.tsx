"use client";

import React, { useState } from "react";
import Link from "next/link";
import StudioHero from "./StudioHero";
import SelectedFilms from "./SelectedFilms";
import CampaignShowcase from "./CampaignShowcase";
import CampaignPackages from "./CampaignPackages";
import PublishingOptions from "./PublishingOptions";
import StudioInquiry from "./StudioInquiry";
import { TrustBlock } from "@/components/TrustBlock";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { HomeFaq } from "@/components/HomeFaq";
import { CampaignPackage, PublishingOption } from "@/data/packages";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Marquee";
import { ArrowRight } from "lucide-react";

// Dedicated services band (F17): one line per service + a link to its page.
const HOMEPAGE_SERVICES = [
  {
    name: "SaaS Walkthroughs",
    line: "A guided tour of your product, narrated over your real interface.",
    href: "/services/saas-walkthrough-video",
  },
  {
    name: "Launch Films",
    line: "A high-impact product film for launch day and your homepage hero.",
    href: "/services/explainer-video-production",
  },
  {
    name: "App Previews",
    line: "Fluid iOS & Android demos with touch gestures and device framing.",
    href: "/services/app-demo-video",
  },
  {
    name: "AI UGC Ads",
    line: "Short AI UGC ads with captions for social feeds.",
    href: "/services/ai-ugc-ads",
  },
  {
    name: "Screencast Tutorials",
    line: "Clean, fast instructional videos for support and onboarding.",
    href: "/services/screencast-tutorials",
  },
  {
    name: "Onboarding Videos",
    line: "Step-by-step first-run videos that get new users to value fast.",
    href: "/services",
  },
];

export default function StudioPageContent() {
  const [selectedPackage, setSelectedPackage] =
    useState<CampaignPackage["id"]>("product-launch");
  const [selectedPublishing, setSelectedPublishing] =
    useState<PublishingOption["id"]>("self");

  const handleSelectPackage = (id: CampaignPackage["id"]) => {
    setSelectedPackage(id);
    const inquiryEl = document.getElementById("inquiry");
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectPublishing = (id: PublishingOption["id"]) => {
    setSelectedPublishing(id);
  };

  return (
    <>
      {/* 1. Studio Hero */}
      <StudioHero />

      {/* 1b. Services marquee */}
      <Marquee
        className="py-5 border-b border-white/[0.06] bg-[#08090E]"
        items={[
          "SaaS Launch Films",
          "Product Walkthroughs",
          "App Store Previews",
          "AI UGC Ads",
          "Screencast Tutorials",
          "Onboarding Videos",
          "Custom UI Motion",
        ]}
      />

      {/* 2. Selected Films (Orbitra One, Bloom, Bybit) */}
      <SelectedFilms />

      {/* 3. Signature Showcase: One feature. Three frames. */}
      <CampaignShowcase />

      {/* 3b. What we make — dedicated services band (F17 / F23) */}
      <section
        className="py-20 sm:py-24 relative overflow-hidden bg-[#0A0D14] border-t border-white/[0.06]"
        aria-label="Video services"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#FAF8F5] tracking-tight">
              SaaS explainer video service — what we make
            </h2>
            <p className="mt-3 text-base text-[#C8C2B7] leading-relaxed">
              Explainer sells the outcome, walkthrough proves the interface, screencast teaches one task. Pick by the job your video must do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOMEPAGE_SERVICES.map((service, idx) => (
              <Reveal key={service.name} delay={idx * 120} className="h-full">
                <Link
                  href={service.href}
                  className="group h-full block p-6 rounded-2xl bg-[#0F121C] border border-white/[0.08] hover:border-[#D4FF3A]/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-[#D4FF3A] transition-colors">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#C8C2B7] leading-relaxed">
                    {service.line}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4FF3A]">
                    <span>See the service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-slate-400 leading-relaxed">
            New to explainer videos? Read{" "}
            <Link
              href="/blog/what-is-an-explainer-video"
              className="font-semibold text-[#D4FF3A] hover:text-[#C2F028] underline underline-offset-4"
            >
              What is an explainer video?
            </Link>{" "}
            — or see the{" "}
            <Link
              href="/services/explainer-video-production"
              className="font-semibold text-[#D4FF3A] hover:text-[#C2F028] underline underline-offset-4"
            >
              explainer video production service
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 4. Campaign Packages sale ($314, $524 Featured, $839; was $449/$749/$1,199) */}
      <CampaignPackages
        selectedPackageId={selectedPackage}
        onSelectPackage={handleSelectPackage}
      />

      {/* 5. Who hits publish? Optional publishing + Sample $593 sale Runway Calendar ($524 Product Launch + $69 Launch Publishing; was $848) */}
      <PublishingOptions
        selectedPublishingId={selectedPublishing}
        onSelectPublishing={handleSelectPublishing}
        selectedPackageId={selectedPackage}
      />

      {/* 6. Project Inquiry Form with Live Quote Estimate */}
      <StudioInquiry
        initialPackage={selectedPackage}
        initialPublishing={selectedPublishing}
        onPackageChange={setSelectedPackage}
        onPublishingChange={setSelectedPublishing}
      />

      {/* 7. Verified Social Proof & Track Record */}
      <TrustBlock />

      {/* 8. 4-Step Production Process */}
      <ProcessTimeline />

      {/* 9. Frequently Asked Questions */}
      <HomeFaq />
    </>
  );
}
