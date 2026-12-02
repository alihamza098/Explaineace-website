"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  /** Delay in ms before the element animates in once visible. */
  delay?: number;
  /** Animation variant. */
  variant?: "up" | "fade" | "scale" | "left" | "right";
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Scroll-triggered entrance animation. Content is always server-rendered
 * (SEO-safe); it is only hidden when JS is running (`html.js`), and
 * reduced-motion users see it immediately.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  variant = "up",
  className = "",
  as: Tag = "div",
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Replay on re-entry so desktop scrolling clearly shows the motion
        // instead of every section looking static after the first pass.
        el.classList.toggle("is-visible", entry.isIntersecting);
      },
      // Trigger once the element is properly inside the viewport (not at
      // the first pixel), so the entrance is actually seen as it plays.
      { threshold: 0.08, rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Component = Tag as React.ElementType;
  return (
    <Component
      ref={ref}
      data-reveal={variant}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Component>
  );
};
