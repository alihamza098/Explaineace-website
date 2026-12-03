"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, ArrowRight, Pause, Volume2, Sparkles, CheckCircle2, Film } from "lucide-react";
import { SaleBadge } from "@/components/SaleBadge";

// Single poster source for the hero reel (F18 / P-Perf-3): the <video poster>
// below is the ONLY fetch of this image — the old next/image poster fetch
// was removed. (A film-still poster exists locally at /hero/hero-still.jpg
// but cannot be pushed via the GitHub connector, which rejects binary files;
// the tracked poster webp is used until the still is committed via git.)
const HERO_POSTER_SRC = "/hero/explainerace-saas-product-video-studio-hero-poster-play.webp";

export const StudioHero: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  // Play video with audio
  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn("Autoplay with audio blocked or interrupted:", err);
          setIsPlaying(true);
        });
    } else {
      setIsPlaying(true);
    }

    // On mobile, ensure video is in view
    if (window.innerWidth < 1024 && playerContainerRef.current) {
      playerContainerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handlePauseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  };

  // Auto-pause video when scrolled completely offscreen or tab hidden
  useEffect(() => {
    if (!heroRef.current || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(heroRef.current);

    const handleVisibilityChange = () => {
      if (document.hidden && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden border-b border-white/[0.06]"
      aria-label="Studio Hero"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="aurora absolute top-[10%] left-1/2 -translate-x-1/2 w-[720px] h-[400px] bg-brand-600/25 blur-[140px] rounded-full" />
        <div className="aurora-slow absolute top-[25%] right-[10%] w-[420px] h-[420px] bg-[#D4FF3A]/20 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Studio Headline, 3-Pillar First-Screen Value, Actions */}
          <div className="lg:col-span-7 text-left space-y-6 sm:space-y-7">
            {/* Studio Badge */}
            <div className="fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="w-2 h-2 rounded-full bg-[#D4FF3A] animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-300">
                Animated Product Video Studio
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-[#D4FF3A] font-medium">Ali · Video Specialist</span>
            </div>

            {/* Headline: "Product films in motion — explainer videos that launch SaaS" */}
            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#FAF8F5] leading-[1.08] break-words"
              aria-label="Product films in motion — explainer videos that launch SaaS"
            >
              <span className="line-mask">
                <span className="line-rise" style={{ "--d": "60ms" } as React.CSSProperties}>
                  Product films
                </span>
              </span>{" "}
              <span className="line-mask">
                <span
                  className="line-rise text-shimmer bg-gradient-to-r from-[#FAF8F5] via-slate-100 to-[#D4FF3A] bg-clip-text text-transparent"
                  style={{ "--d": "180ms" } as React.CSSProperties}
                >
                  in motion.
                </span>
              </span>
              <span className="block mt-3 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-300">
                — explainer videos that launch SaaS
              </span>
            </h1>

            {/* Supporting Line */}
            <p className="fade-up text-base sm:text-xl text-[#E6E1D8] font-normal leading-relaxed max-w-2xl" style={{ "--d": "300ms" } as React.CSSProperties}>
              Launch your software with a product film, show people how it works with clear tutorials, and get social cuts ready for every screen.
            </p>

            {/* First-Screen Buyer Proof: 3 Core Truths */}
            <div className="fade-up pt-1 pb-1 grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-white/[0.08] text-xs" style={{ "--d": "420ms" } as React.CSSProperties}>
              <div className="flex items-start gap-2 py-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4FF3A] shrink-0 mt-0.5" />
                <span className="text-slate-200 font-medium leading-snug">
                  <strong>Main product video:</strong> High-impact launch film or clear walkthrough.
                </span>
              </div>
              <div className="flex items-start gap-2 py-2 border-t sm:border-t-0 sm:border-l border-white/[0.06] sm:pl-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4FF3A] shrink-0 mt-0.5" />
                <span className="text-slate-200 font-medium leading-snug">
                  <strong>3 format cuts:</strong> Every social edit delivered in 16:9, 1:1, and 9:16.
                </span>
              </div>
              <div className="flex items-start gap-2 py-2 border-t sm:border-t-0 sm:border-l border-white/[0.06] sm:pl-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4FF3A] shrink-0 mt-0.5" />
                <span className="text-slate-200 font-medium leading-snug">
                  <strong>Flexible publishing:</strong> Post them yourself or hire me to handle scheduling.
                </span>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="fade-up pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4" style={{ "--d": "540ms" } as React.CSSProperties}>
              {/* Primary Action: Start a project */}
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 text-sm font-bold text-black bg-[#D4FF3A] hover:bg-[#C2F028] px-7 py-3.5 rounded-full shadow-lime-glow hover:shadow-lime-glow-lg transition-all duration-200 active:scale-95 text-center"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Secondary Action: Watch launch film */}
              <button
                type="button"
                onClick={handlePlayVideo}
                className="inline-flex items-center justify-center gap-2.5 text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] hover:border-white/25 px-6 py-3.5 rounded-full backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 group"
                aria-label="Watch ExplainerAce launch film (0:38)"
              >
                <span className="w-6 h-6 rounded-full bg-[#D4FF3A]/20 flex items-center justify-center text-[#D4FF3A] group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Watch launch film</span>
                <span className="text-xs text-slate-400 font-mono">(0:38)</span>
              </button>

              {/* Text link: Explore packages */}
              <a
                href="#packages"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-[#D4FF3A] underline underline-offset-4 decoration-white/20 hover:decoration-[#D4FF3A] transition-colors py-2"
              >
                <span>Explore packages</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Quick reassurance */}
            <p className="fade-up flex flex-wrap items-center gap-2 text-xs text-slate-400" style={{ "--d": "640ms" } as React.CSSProperties}>
              <span>Campaign packages from $314</span>
              <SaleBadge />
              <span>ends 31 Dec 2026 · Turnaround in 2–5 business days · 2 revision rounds</span>
            </p>
          </div>

          {/* Right Column: Main Website Hero Video Player */}
          <div
            ref={playerContainerRef}
            className="lg:col-span-5 relative flex flex-col items-center justify-center mt-6 lg:mt-0"
          >
            {/* Ambient lime glow catch behind video frame */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-600/25 via-[#D4FF3A]/20 to-transparent blur-3xl pointer-events-none" />

            {/* 16:9 Video Player Frame */}
            <div className="stage-enter relative w-full max-w-[560px] aspect-video rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0E1015] shadow-2xl overflow-hidden group">
              {/* HTML5 Native Video Tag */}
              <video
                ref={videoRef}
                controls={isPlaying}
                playsInline
                preload="metadata"
                poster={HERO_POSTER_SRC}
                src="/hero/explainerace-saas-product-video-studio-hero-1080p-web.mp4"
                className="w-full h-full object-cover relative z-10"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                Your browser does not support the video tag.
              </video>

              {/* Click-to-Play Facade (visible before playing).
                  The poster comes from the <video poster> above — no separate
                  image fetch here, so the poster is downloaded exactly once. */}
              {!isPlaying && (
                <div
                  onClick={handlePlayVideo}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 bg-black/20 hover:bg-black/10 group"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handlePlayVideo();
                    }
                  }}
                  aria-label="Click to play ExplainerAce hero video with sound"
                >
                  {/* Gradient scrim over the video poster (no image element here) */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

                  {/* Top Header Pill */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/[0.1] text-[11px] text-warm-200 font-mono">
                      <span className="w-2 h-2 rounded-full bg-[#D4FF3A] animate-pulse" />
                      <span>ExplainerAce Studio Film</span>
                    </div>

                    <div className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#D4FF3A]/30 text-[11px] font-mono font-semibold text-[#D4FF3A]">
                      1080p · 0:38
                    </div>
                  </div>

                  {/* Center Glowing Play Button */}
                  <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D4FF3A] text-black flex items-center justify-center shadow-lime-glow-lg group-hover:scale-110 group-active:scale-95 transition-all duration-300">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-black text-black ml-1" />
                  </div>

                  {/* Bottom Audio Cue Pill */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/[0.12] text-xs text-warm-200">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Volume2 className="w-3.5 h-3.5 text-[#D4FF3A]" />
                      <span>Click to watch with sound</span>
                    </div>
                    <span className="text-[11px] font-mono text-warm-400">38.3s</span>
                  </div>
                </div>
              )}
            </div>

            {/* Video Footer Caption */}
            <div className="mt-3 flex items-center justify-between w-full max-w-[560px] px-2 text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-[#D4FF3A]" />
                <span>ExplainerAce Official Studio Reel</span>
              </span>
              <span>1920×1080 · 30fps</span>
            </div>

            {/* Transcript / summary of the 38s reel (F14). Written only from
                the site's own copy — no narration is claimed, so no .vtt
                captions track is added (open item: a .vtt needs the reel's
                actual narration, which is not published anywhere on the site). */}
            <p className="mt-3 w-full max-w-[560px] px-2 text-xs text-slate-400 leading-relaxed">
              <span className="font-semibold text-slate-300">
                About this reel (0:38):{" "}
              </span>
              A fast cut through the studio&apos;s work — a dark-mode SaaS launch
              film with 3D UI motion, a narrated walkthrough with focal zooms
              and cursor highlights, and matching social edits in 16:9, 1:1 and
              9:16. It previews the same campaign system on this page: one
              master film, plus social cuts ready for every screen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioHero;
