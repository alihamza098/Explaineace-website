import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#08090E",
};

export const metadata: Metadata = {
  title: {
    default: "ExplainerAce — Product Films in Motion | SaaS Launch Promos & UI Walkthroughs",
    template: "%s | EXPLAINERACE",
  },
  description:
    "Hire Ali for screencast video production and SaaS explainer videos. Crystal-clear product demos and software walkthroughs — campaign packages from $314. Get a quote today.",
  icons: {
    icon: "/icon.svg",
    apple: "/logo.png",
  },
  keywords: [
    "software tutorial video creator",
    "SaaS tutorial video",
    "software walkthrough video",
    "app demo video",
    "mobile app tutorial video",
    "website walkthrough video",
    "software training video",
    "product explainer video",
    "screen recording tutorial",
    "SaaS onboarding video",
    "software demo video",
  ],
  authors: [{ name: "Ali", url: siteConfig.fiverr.profileUrl }],
  creator: "Ali (EXPLAINERACE)",
  publisher: "EXPLAINERACE",
  metadataBase: new URL(siteConfig.siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "EXPLAINERACE | Software Tutorials & SaaS Walkthrough Specialist",
    description: siteConfig.subheadline,
    images: [
      {
        url: "https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg",
        width: 1200,
        height: 630,
        alt: "ExplainerAce — Product Films in Motion | SaaS Launch Promos & UI Walkthroughs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EXPLAINERACE | Software Tutorials & SaaS Walkthroughs",
    description: siteConfig.subheadline,
    images: ["https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg"],
  },
  verification: {
    google: "wg_6qxRwz-Q9S7_d3SPwA7j6vmlHrxuZEX8v_fQuBMk",
    other: {
      "p:domain_verify": "ff232ba86b16a3b241cacb8c680f9841",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "EXPLAINERACE",
  "alternateName": "ExplainerAce Software Video Production",
  "description":
    "Professional software tutorial videos, SaaS product walkthroughs, app demos, and training content for software companies, startups, and product teams.",
  "url": siteConfig.siteUrl,
  "image": "https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg",
  "telephone": siteConfig.whatsapp.number,
  "email": siteConfig.contactEmail,
  "sameAs": [siteConfig.linkedin.pageUrl, siteConfig.youtube.channelUrl],
  "priceRange": "$$$",
  "founder": {
    "@type": "Person",
    "name": "Ali",
    "jobTitle": "Software Tutorial & SaaS Video Specialist",
    "sameAs": [
      siteConfig.fiverrProfiles[0].url,
      siteConfig.fiverrProfiles[1].url,
      siteConfig.youtube.playlistUrl,
      siteConfig.linkedin.profileUrl,
    ],
  },
  "areaServed": "Worldwide",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Software Video Production Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "SaaS Walkthrough & Onboarding Videos",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile App Demo & Gesture Walkthroughs",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Software Feature Tutorials & Documentation Videos",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-5251798527185191" />
        <meta
          name="p:domain_verify"
          content="ff232ba86b16a3b241cacb8c680f9841"
        />
        {/* Flag JS early so scroll-reveal styles never flash hidden content for no-JS/crawlers */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#08090E] text-slate-100 antialiased selection:bg-accent-lime selection:text-black overflow-x-clip">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <LeadCapturePopup />
      </body>
    </html>
  );
}
