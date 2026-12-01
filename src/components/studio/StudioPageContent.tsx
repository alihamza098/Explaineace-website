"use client";

import React, { useState } from "react";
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
      <Reveal>
        <CampaignShowcase />
      </Reveal>

      {/* 4. Campaign Packages ($249, $499 Featured, $899) */}
      <CampaignPackages
        selectedPackageId={selectedPackage}
        onSelectPackage={handleSelectPackage}
      />

      {/* 5. Who hits publish? Optional publishing + Sample $598 Runway Calendar */}
      <Reveal>
        <PublishingOptions
          selectedPublishingId={selectedPublishing}
          onSelectPublishing={handleSelectPublishing}
          selectedPackageId={selectedPackage}
        />
      </Reveal>

      {/* 6. Project Inquiry Form with Live Quote Estimate */}
      <Reveal>
        <StudioInquiry
          initialPackage={selectedPackage}
          initialPublishing={selectedPublishing}
          onPackageChange={setSelectedPackage}
          onPublishingChange={setSelectedPublishing}
        />
      </Reveal>

      {/* 7. Verified Social Proof & Track Record */}
      <Reveal>
        <TrustBlock />
      </Reveal>

      {/* 8. 4-Step Production Process */}
      <Reveal>
        <ProcessTimeline />
      </Reveal>

      {/* 9. Frequently Asked Questions */}
      <Reveal>
        <HomeFaq />
      </Reveal>
    </>
  );
}
