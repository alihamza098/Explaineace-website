import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/siteConfig";

// F35: per-page last-modified dates instead of one identical build timestamp.
// - Pages edited in the 1 Dec 2026 price/SEO pass: 2026-12-01 (true once merged).
// - Remaining static pages: 2026-11-29, the end of the 26–29 Nov site revamp
//   (approximation — no per-file history is recorded for them; see report).
// - Blog pages use each post's updatedAt from blog.ts, so the two new posts
//   (60-second-product-demo-script-template,
//   how-long-should-saas-onboarding-video-be) appear automatically once they
//   are added to blog.ts — no sitemap edit needed for them.
// - Projects carry no per-item date in src/data/projects.ts, so they share
//   2026-11-29; a per-project date needs a date field added to that data file.
const staticLastModified: Record<string, string> = {
  "": "2026-11-29",
  "/work": "2026-12-01",
  "/services": "2026-12-01",
  "/services/saas-walkthrough-video": "2026-12-01",
  "/services/screencast-tutorials": "2026-12-01",
  "/services/app-demo-video": "2026-12-01",
  "/services/ai-ugc-ads": "2026-12-01",
  "/services/explainer-video-production": "2026-12-01",
  "/pricing": "2026-12-01",
  "/blog": "2026-11-29",
  "/about": "2026-12-01",
  "/process": "2026-12-01",
  "/contact": "2026-12-01",
  "/privacy": "2026-11-29",
  "/terms": "2026-12-25",
  "/cookies": "2026-12-25",
  "/author/ali-hamza": "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const staticPages = Object.keys(staticLastModified).map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(staticLastModified[route]),
    changeFrequency: "weekly" as const,
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/services/")
        ? 0.9
        : route === "/blog" || route === "/services"
        ? 0.85
        : 0.8,
  }));

  const blogPages = blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const noindexProjectIds = new Set(["fitamps-onboarding-login","fitamps-trainer-setup","nz-leads-platform","maths-labs-interactive","screencast-production-showcase","fiverr-marketplace-brand-promo"]);
  const projectPages = projects.filter((p) => !noindexProjectIds.has(p.id)).map((p) => ({
    url: `${baseUrl}/work/${p.id}`,
    lastModified: new Date("2026-11-29"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages, ...projectPages];
}
