"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "explainerace-lead-popup";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function LeadCapturePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const shownRef = useRef(false);

  useEffect(() => {
    if (pathname === "/contact" || pathname === "/privacy") return;
    try {
      const last = Number(localStorage.getItem(STORAGE_KEY) || 0);
      if (Date.now() - last < WEEK_MS) return;
    } catch {}
    const show = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      setOpen(true);
    };
    const timer = window.setTimeout(show, 25000);
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 8) show();
    };
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [pathname]);

  const remember = () => {
    try { localStorage.setItem(STORAGE_KEY, String(Date.now())); } catch {}
  };
  const close = () => { remember(); setOpen(false); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Website lead",
          email,
          company: website || "Not provided",
          projectType: "Free hero audit",
          selectedPackage: "Free 15s Hero Audit",
          message: `Free 15-second hero audit requested from popup.\nWebsite: ${website || "Not provided"}\nPage viewed: ${window.location.href}`,
        }),
      });
      if (!res.ok) throw new Error("failed");
      remember();
      setStatus("done");
      window.setTimeout(() => setOpen(false), 3500);
    } catch {
      setStatus("error");
    }
  };

  if (!open) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-[90] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]" role="dialog" aria-label="Free hero audit">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0d1018]/95 p-5 shadow-2xl backdrop-blur">
        <div className="absolute inset-x-0 top-0 h-1 bg-[#bef264]" />
        <button onClick={close} aria-label="Close" className="absolute right-3 top-3 text-slate-400 hover:text-white text-xl leading-none">×</button>
        {status === "done" ? (
          <div className="py-3">
            <p className="text-lg font-bold text-white">You’re in ✅</p>
            <p className="mt-1 text-sm text-slate-300">We’ll review your hero and email what we’d fix first.</p>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bef264]">Free 15-second audit</p>
            <h2 className="mt-1 pr-6 text-xl font-extrabold leading-tight text-white">Can visitors understand your product in 5 seconds?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Drop your email — we’ll review your homepage hero and send what we’d fix first. No pitch, no spam.</p>
            <form onSubmit={submit} className="mt-4 space-y-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work email" className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#bef264]" />
              <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Your website (optional)" className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#bef264]" />
              <button disabled={status === "sending"} className="w-full rounded-xl bg-[#bef264] px-4 py-2.5 text-sm font-extrabold text-black transition hover:brightness-110 disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send my free audit →"}
              </button>
              {status === "error" && <p className="text-xs text-red-300">Couldn’t send — please email ali@explainerace.com instead.</p>}
              <p className="text-[11px] text-slate-500">500+ projects · 4.8/5 from 160+ reviews · One email, that’s it.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
