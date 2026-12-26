export interface BlogPost {
  slug: string;
  title: string;
  headline: string;
  excerpt: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: "Pricing & ROI" | "Production Guides" | "Case Studies" | "Strategy" | "AI Video & Ads";
  featuredImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
  content: {
    intro: string[];
    summaryBox: {
      headline: string;
      points: string[];
    };
    sections: {
      id: string;
      heading: string;
      body: string[];
      listItems?: string[];
      video?: {
        videoId: string;
        title: string;
        subtitle?: string;
        category?: string;
        duration?: string;
        projectId?: string;
      };
      callout?: {
        type: "tip" | "warning" | "stat";
        title: string;
        text: string;
      };
      table?: {
        headers: string[];
        rows: string[][];
      };
    }[];
    faqs: {
      q: string;
      a: string;
    }[];
  };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "saas-explainer-video-cost-2026",
    title: "How Much Does a SaaS Explainer Video Cost in 2026? (Honest Breakdown)",
    headline: "The complete, transparent pricing guide for SaaS founders, product teams, and startups.",
    excerpt:
      "Planning a SaaS walkthrough or product explainer? Here is what agencies, generalist freelancers, and specialised solo creators charge in 2026 — plus ExplainerAce package and single-video prices, with sale and regular rates labelled.",
    metaDescription:
      "How much does a SaaS explainer video cost in 2026? Compare agency, marketplace and specialist rates, worked package examples, and package vs single-video pricing.",
    publishedAt: "2026-09-28",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "Pricing & ROI",
    featuredImage: "https://img.youtube.com/vi/p0v9DLSzjOU/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "SaaS Video Pricing",
      "Product Walkthroughs",
      "Software Tutorials",
      "Video ROI",
      "SaaS Marketing",
    ],
    content: {
      intro: [
        "If you are launching a SaaS product or looking to reduce churn on your onboarding funnel, adding a high-clarity video walkthrough is one of the highest-leverage investments you can make.",
        "Prices vary because formats vary. A custom animated explainer and a real-screen walkthrough are different products, so compare format first, then provider. Vidico's 2026 cost guide puts specialist studios at $5,000–$15,000 for a 60-second explainer and full-service agencies at $10,000–$50,000+, while freelancers are listed at $500–$3,000 (checked 23 Dec 2026).",
        "In this guide, we break down what SaaS explainer videos cost in 2026 by format, the 5 core drivers behind the price, and worked examples. ExplainerAce prices show both the sale price (30% off until 31 Dec 2026) and the regular price. Market ranges are dated seller/guide figures, not quotes for your project.",
      ],
      summaryBox: {
        headline: "Quick Summary: Typical 2026 SaaS Video Rates",
        points: [
          "Custom animation, specialist studio: $5,000 – $15,000 for 60 seconds (Vidico 2026 guide, checked 23 Dec 2026)",
          "Full-service agency: $10,000 – $50,000+ (Vidico 2026 guide); freelancer: $500 – $3,000 (same source)",
          "Real-screen walkthrough/screencast is a different format from custom animation and is priced lower because your interface is the visual.",
          "ExplainerAce campaign packages: $314 / $524 / $839 on sale until 31 Dec 2026 (regular $449 / $749 / $1,199), each bundling a master film with captioned social edits in 3 formats.",
          "ExplainerAce single videos: from $137 per 60 seconds on sale (regular $195) for a screencast tutorial; $244 on sale (regular $349) for a fancy SaaS walkthrough.",
          "Biggest cost factors: Video length, complexity of UI zooms/cursor smoothing, custom voiceover licensing, and revisions.",
        ],
      },
      sections: [
        {
          id: "industry-cost-comparison",
          heading: "The 3 Ways to Produce a SaaS Video (And What Each Costs)",
          body: [
            "Video production pricing is not determined by camera gear anymore—it is determined by the provider's overhead and domain expertise in software interfaces.",
            "Here is how the three main options compare in real-world scenarios:",
          ],
          table: {
            headers: ["Provider Type", "Average Cost (60–90s)", "Turnaround Time", "Typical Quality & Fit"],
            rows: [
              [
                "Full-service agency (custom animation)",
                "$10,000 – $50,000+",
                "Varies by studio",
                "Vidico 2026 guide range. Best when you need original characters, illustration or a brand campaign, not just your interface explained.",
              ],
              [
                "Freelancer",
                "$500 – $3,000",
                "Varies",
                "Vidico 2026 guide range. Quality and software experience vary widely; check finished SaaS examples before booking.",
              ],
              [
                "ExplainerAce real-screen specialist",
                "$137–$244 single on sale (regular $195–$349)",
                "24–72 hours single; 2–5 days packages",
                "Our fixed prices below. Direct with the creator, 4K capture, zooms, cursor smoothing, studio voiceover and captions.",
              ],
            ],
          },
        },
        {
          id: "cost-drivers",
          heading: "The 5 Factors That Dictate Your Video's Cost",
          body: [
            "When requesting a quote for your software video, five primary variables determine the total production effort:",
          ],
          listItems: [
            "1. Video Duration: A 60-second micro-demo focusing on one core feature requires significantly less editing than a 4-minute comprehensive multi-role admin tour.",
            "2. Post-Production Polish (Focal Zooms & Cursor Tracking): High-converting software videos do not show static wide screens. They require frame-by-frame zoom keyframing (up to 200%), click ripple effects, and stabilized cursor curves so viewers never lose track of where to look.",
            "3. Scripting & Storyboard Sequencing: Providing your own step-by-step workflow bullet points keeps the price lower than commissioning the creator to explore your sandbox from scratch.",
            "4. Voiceover & Audio Mastering: Studio human voiceover recording with de-essing, dynamic compression, and custom background music ducking requires dedicated sound engineering.",
            "5. Revision Rounds: Transparent agreements typically include 2 to 3 revision passes for fine-tuning timing, text callouts, and zoom transitions.",
          ],
          callout: {
            type: "tip",
            title: "Compare like with like",
            text: "A headline price means little without the deliverables behind it. Before comparing quotes, check the video length, revision rounds, captioning, export formats and commercial rights included in each one.",
          },
        },
        {
          id: "case-study-example",
          heading: "Real-World Example: Prim Automation Workflow Walkthrough",
          body: [
            "Consider the Prim Automation walkthrough example. The focus is authentic product utility rather than abstract graphics:",
            "• Crystal-clear 4K screen capture of the actual web dashboard.",
            "• Precision dynamic zooms highlighting API connection buttons and automated trigger flows.",
            "• Natural, friendly studio narration paced to let the viewer absorb each interface transition.",
            "The result is a homepage-ready walkthrough of the real product. A single walkthrough like this is $244 on sale until 31 Dec 2026 (regular $349) at our current rates.",
          ],
        },
        {
          id: "explainerace-package-prices",
          heading: "ExplainerAce Package Prices: Sale vs Regular (Worked Examples)",
          body: [
            "Most SaaS teams do not just need one film — they need the launch or feature video plus short captioned cuts for LinkedIn, X, YouTube Shorts and the homepage. That is why our campaign packages bundle a master film with distinct social edits, each exported in 16:9, 1:1 and 9:16 with burned-in captions, one draft post caption per edit, a suggested posting order, and two consolidated revision rounds. Turnaround is 2–5 business days for every package.",
            "Prices checked 9 Dec 2026. The sale column is 30% off until 31 Dec 2026; the regular column is what the same package costs from 1 Jan 2027.",
          ],
          table: {
            headers: ["Package", "Sale until 31 Dec 2026", "Regular price", "What you get"],
            rows: [
              [
                "Feature Demo",
                "$314",
                "$449",
                "One 45–60s narrated walkthrough of real product screens + 2 social edits (quick tip, feature reveal) in 3 formats each = 7 finished files. Best for one feature release or one workflow.",
              ],
              [
                "Product Launch",
                "$524",
                "$749",
                "One 30–45s screen-led launch film + 3 social edits (teaser, launch announcement, feature spotlight) in 3 formats each = 10 finished files. Best for a launch, Product Hunt day or homepage hero.",
              ],
              [
                "Launch + Onboarding",
                "$839",
                "$1,199",
                "One 30–45s launch film + two 45–60s narrated tutorials + 5 social edits in 3 formats each = 18 finished files. Best when new users also need teaching, not just announcing.",
              ],
            ],
          },
          video: {
            videoId: "M5CJdH4k8wU",
            title: "Zestbrief — AI Meeting Summaries & Action Items SaaS Walkthrough",
            subtitle: "A 39-second SaaS walkthrough explainer, produced by EXPLAINERACE — the kind of master film a package is built around.",
            category: "SaaS Explainer",
            duration: "0:39",
            projectId: "zestbrief-ai-meeting-saas",
          },
        },
        {
          id: "worked-cost-examples",
          heading: "Three Worked Examples, Priced End to End",
          body: [
            "Example 1 — one feature release. You are shipping a single workflow improvement and want a help-centre-ready walkthrough plus two social cuts. Feature Demo covers it in one fixed price: $314 on sale until 31 Dec 2026 (regular $449), 7 finished files, delivered in 2–5 business days. Compare that with a single fancy walkthrough at $244 on sale (regular $349): the package is $70 more during the sale and adds the two captioned social edits in every format.",
            "Example 2 — a product launch. You need a hero film for launch day plus teaser, announcement and spotlight cuts. Product Launch is $524 on sale (regular $749) for 10 finished files. If you also want us to publish the launch — up to 6 organic placements across 2 agreed accounts over 2 weeks, with adapted copy and live links — that adds $69 once on sale (regular $99), for a $593 total during the sale (regular $848). Posting yourself is included at no extra cost.",
            "Example 3 — launch plus onboarding. You are launching and your first-run experience needs teaching. Launch + Onboarding is $839 on sale (regular $1,199) for 3 masters and 5 social edits — 18 finished files — so the announcement and the two key getting-started tutorials arrive as one consistent set instead of three separate commissions.",
            "Every package covers one product and one language. Original 3D production, extensive UI reconstruction and additional scripts are scoped separately, which is where the custom range below applies. See the full breakdown on our [Pricing page](/pricing).",
          ],
        },
        {
          id: "package-vs-single-video",
          heading: "Package vs Single Video: Which Should You Buy?",
          body: [
            "Buy a single video when you need exactly one asset for one surface — a tutorial for the help centre, or one walkthrough for the homepage. Buy a package when the same story has to work on the homepage, in the help centre and on social feeds, because the social edits are cut from the same production rather than re-commissioned later.",
          ],
          table: {
            headers: ["Option", "Sale until 31 Dec 2026", "Regular price", "Choose it when"],
            rows: [
              [
                "Simple Screencast Tutorial (single)",
                "$137 per 60 seconds",
                "$195 per 60 seconds",
                "You need a clean step-by-step tutorial for a knowledge base or SOP. 24–48 hour turnaround, 2 revision rounds. See our [Screencast Tutorial Service](/services/screencast-tutorials).",
              ],
              [
                "Fancy SaaS Walkthrough (single)",
                "$244 per 60 seconds",
                "$349 per 60 seconds",
                "You need one polished homepage or onboarding walkthrough with dynamic zooms and cursor tracking. 48–72 hour turnaround, 2 revision rounds. See our [SaaS Walkthrough Video Service](/services/saas-walkthrough-video).",
              ],
              [
                "Campaign package",
                "$314 – $839",
                "$449 – $1,199",
                "You need a master film plus captioned social edits in 16:9, 1:1 and 9:16, with draft captions and a posting order. 2–5 business days, 2 consolidated revision rounds.",
              ],
              [
                "Custom UI Motion Explainer (single)",
                "$840 – $1,260 per project",
                "$1,200 – $1,800 per project",
                "Your UI needs custom motion-graphics reconstruction rather than real screen capture. 5–8 day turnaround, milestone-based revisions.",
              ],
            ],
          },
        },
        {
          id: "how-to-save",
          heading: "How Smart SaaS Founders Get Agency Quality on a Lean Budget",
          body: [
            "To get the maximum return on your video investment, follow these three practical steps before hiring a creator:",
          ],
          listItems: [
            "Prepare a staging demo account: Populate your software with clean dummy data (realistic names, sample numbers, crisp avatars) rather than blank placeholder screens.",
            "List your top 3 'Aha!' moments: Don't try to cover every settings page. Highlight the single problem your software solves better than anyone else.",
            "Work directly with a specialist: Avoid middlemen agencies. Working directly with a video specialist who understands software UX ensures instant turnaround and zero miscommunication.",
            "Ready to see real examples and rates? Explore our dedicated [SaaS Walkthrough Video Service](/services/saas-walkthrough-video), check our transparent [SaaS Video Production Pricing](/pricing), or inspect the [Prim Automation Case Study](/work/prim-automation) to see exact production specs. Before you commission anything, our guide on [how to brief a video studio](/blog/how-to-brief-a-video-studio) lists what to prepare so quotes come back accurate.",
            "New to the format? Start with our [What Is an Explainer Video? guide](/blog/what-is-an-explainer-video) — definition, six types, length and 2026 costs — or go straight to our [Explainer Video Production Service](/services/explainer-video-production): single videos from $137 on sale until 31 Dec 2026 (regular $195), campaign packages from $314 on sale (regular $449).",
          ],
        },
      ],
      faqs: [
        {
          q: "How long should a SaaS explainer video be?",
          a: "For homepage conversion, 60 to 90 seconds is optimal. For onboarding tutorials and feature documentation, 2 to 3 minutes allows you to explain complex multi-step workflows thoroughly.",
        },
        {
          q: "Do I need a script before requesting a video quote?",
          a: "Not necessarily. A rough bulleted outline of your key feature steps is plenty. An experienced software video creator will help refine the pacing and spoken script to fit the visuals.",
        },
        {
          q: "How long does production take, and how many revisions are included?",
          a: "Campaign packages take 2–5 business days. Single screencast tutorials take 24–48 hours and fancy SaaS walkthroughs 48–72 hours; custom UI motion projects take 5–8 days. Packages and standard single videos include two revision rounds (two consolidated rounds on packages), so gather feedback in one pass per round to keep the schedule.",
        },
        {
          q: "What files do I receive?",
          a: "Packages deliver the landscape master plus every social edit in 16:9, 1:1 and 9:16 with burned-in captions — 7 finished files on Feature Demo, 10 on Product Launch and 18 on Launch + Onboarding — along with one draft post caption per social edit and a suggested posting order. Single videos are delivered as a finished master in the agreed format.",
        },
        {
          q: "Are the prices in this guide sale or regular prices?",
          a: "Both are shown and labelled. ExplainerAce is running 30% off until 31 Dec 2026: packages are $314 / $524 / $839 during the sale and $449 / $749 / $1,199 at regular price; single videos start at $137 on sale and $195 regular. Prices were checked on 9 Dec 2026 — the Pricing page always carries the current figure.",
        },
        {
          q: "What rights are included in the production cost?",
          a: "At EXPLAINERACE, 100% full commercial broadcast rights and intellectual property transfer are included with every project. You can use your video on your website, YouTube, social ads, and investor decks indefinitely.",
        },
        {
          q: "How can I get an exact quote for my SaaS platform?",
          a: "Simply send a direct message on WhatsApp (+92 313 9110721) or email ali@explainerace.com with your website URL and target video length for an immediate, transparent estimate.",
        },
      ],
    },
  },
  {
    slug: "feature-release-videos-saas-changelog",
    title: "Feature Release Videos: A Repeatable Format for SaaS Changelogs",
    headline: "A 30–60 second before/after format your team can reuse for every release.",
    excerpt:
      "Most changelog entries describe a feature; few show it working. This guide gives a repeatable feature release video format — the 30–60 second structure, before/after filming rules, captions, posting sequence and batching — so every release ships with proof, not just text.",
    metaDescription:
      "Feature release videos for SaaS changelogs: a repeatable 30–60s before/after format, captions, posting sequence and batching, with examples.",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readingTime: "7 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/-N4Ui-XdZjA/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Feature Release Video",
      "Changelog Video",
      "SaaS Walkthrough",
      "Product Updates",
      "Feature Demo",
    ],
    content: {
      intro: [
        "Your changelog says what shipped. It rarely shows it. A feature release video closes that gap: 30–60 seconds that put the old workflow and the new workflow side by side, so an existing user understands in one viewing what changed, why it matters, and where to click first.",
        "The mistake is treating each release video as a one-off creative project. Releases are recurring, so the format should be too. This guide sets out a repeatable structure — same beats, same captions, same posting sequence — that a SaaS team can run every sprint or every month without reinventing the brief. It pairs with our [SaaS product launch video checklist](/blog/saas-product-launch-video-checklist): the launch film announces the product, the feature release format keeps announcing what improved.",
      ],
      summaryBox: {
        headline: "The short answer",
        points: [
          "One feature per video, 30–60 seconds: problem, before, after, result, next step",
          "Show the before state briefly — the contrast is what makes the improvement legible",
          "Film the real workflow end to end; no menu tours, no feature lists read aloud",
          "Captions always on: most release videos are watched muted in a feed or inbox",
          "Post in sequence: changelog, in-app, email/social, then help centre as a lasting asset",
          "Batch monthly: one production run for several releases beats one-off commissions",
        ],
      },
      sections: [
        {
          id: "repeatable-structure",
          heading: "1. The repeatable 30–60 second structure",
          body: [
            "Every feature release video answers the same four questions in the same order: what was painful, what changed, how does it work now, and what should I do next? Fix those beats once and each new release is just new screen content in a proven frame — which is also what makes the series recognisable to returning users.",
          ],
          table: {
            headers: ["Beat", "Timing", "What the viewer sees"],
            rows: [
              ["Hook: the old pain", "0–5s", "The problem in the user's words, on the real screen"],
              ["Before", "5–15s", "The old workflow, compressed — enough to feel the friction"],
              ["After", "15–40s", "The new workflow end to end, cursor-led, one job only"],
              ["Result", "40–55s", "The finished state: saved step, cleared queue, synced number"],
              ["Next step", "55–60s", "Where to find it in the product, and one call to action"],
            ],
          },
        },
        {
          id: "before-after",
          heading: "2. Before/after: the contrast does the explaining",
          body: [
            "A release video that only shows the new feature forces the viewer to remember the old way themselves. Showing both — briefly — turns the improvement into something visible: fewer screens, one click instead of five, a queue that clears itself. Keep the before state honest and short; ten seconds of old workflow is plenty, and exaggerating it undermines trust with the users who lived it.",
            "Developer tooling is a good test of the format, because the workflow is technical and the audience is sceptical. This [Mergewell film](/work/mergewell-dev-backlog-saas) keeps to one job — automated pull-request merge queues clearing the backlog — and lets the interface carry the claim instead of adjectives:",
          ],
          video: {
            videoId: "dYvGjP_Bi60",
            title: "Mergewell — Backlog Automation Walkthrough",
            subtitle: "Feature-release example: one technical workflow, shown end to end in 39 seconds",
          },
          listItems: [
            "Same demo data in before and after, so the only variable is the feature",
            "Start the after shot where the before shot ended — continuity sells the change",
            "Zoom to the decision point (the button, the toggle, the result), not the whole dashboard",
            "End on the result state and hold it; do not cut away on the payoff frame",
          ],
        },
        {
          id: "one-job-examples",
          heading: "3. One job per video, even when the release is bigger",
          body: [
            "Releases often bundle three improvements. The video should not. Pick the one change users will feel first, film that job completely, and let the changelog text carry the rest — or make a short series, one video per job, posted across the week. A single video trying to cover everything ends up demonstrating nothing at a pace anyone can follow.",
            "Inventory sync is exactly the kind of multi-step job that tempts teams into a tour. This [Tallybird film](/work/tallybird-ecommerce-inventory-saas) stays on one promise — stock levels staying in sync across channels so a store does not sell out — and shows that single flow in 36 seconds:",
          ],
          video: {
            videoId: "-N4Ui-XdZjA",
            title: "Tallybird — Inventory Sync Walkthrough",
            subtitle: "One-job example: a single workflow carried to its result in 36 seconds",
          },
        },
        {
          id: "captions-formats-posting",
          heading: "4. Captions, formats and the posting sequence",
          body: [
            "Release videos are discovered muted: in a social feed, an email client, an in-app announcement. Burned-in captions are therefore not an accessibility extra, they are the narration for most viewers. Keep each caption line short enough to read at playback speed, and check the vertical crop for UI legibility before posting — a dashboard shrunk into 9:16 with unreadable text proves nothing.",
            "Then post in a fixed sequence so no channel is an afterthought: the changelog entry embeds the 16:9 master, the in-app announcement uses the same cut, email and social get the captioned square or vertical edit, and the help centre keeps the master as the lasting answer to “how does this work now?” — the feature-updates shelf in our [help centre video library guide](/blog/how-many-videos-saas-help-centre-need). One production, four placements, same file set every release.",
          ],
          listItems: [
            "Changelog / release notes: 16:9 master embedded beside the written entry",
            "In-app announcement: same master, linked to the exact screen the video shows",
            "Email and social: captioned 1:1 or 9:16 edit, hook in the first three seconds",
            "Help centre: master filed under feature updates, titled in the user's words",
          ],
        },
        {
          id: "batching",
          heading: "5. Batch the month, not the moment",
          body: [
            "Commissioned release by release, these videos are slow and inconsistent: every one re-pays setup — demo account, brand treatment, voice, captions, review. Batched monthly, the same set is produced in one run with one style and one review round, and the format stays identical across the series, which is what makes it a format rather than a pile of clips.",
            "Batching needs the inputs ready in one place: demo account access, the feature list with the one job each video must show, approved claims, and brand assets. Our [how to brief a video studio](/blog/how-to-brief-a-video-studio) checklist covers exactly what to prepare so a batch run does not stall on access or approvals.",
          ],
        },
        {
          id: "cost",
          heading: "What a feature release video costs",
          body: [
            "This format is what our Feature Demo package is built for: one narrated walkthrough plus two social edits in three formats (7 files), $314 during the 30% sale until 31 Dec 2026 (regular $449), delivered in 2–5 business days. If you only need the master, a single SaaS walkthrough is $244 per 60 seconds on sale until 31 Dec 2026 (regular $349), with 48–72 hour turnaround. For a monthly release cadence, batching several features into one production run is usually the better buy than either one-off.",
            "See the full breakdown on the [pricing page](/pricing), how the format works on our [SaaS walkthrough video service](/services/saas-walkthrough-video) page, or send your next release notes via the [contact page](/contact) — the feature list is the brief, and we will map each item to the one job its video should show.",
          ],
          callout: {
            type: "tip",
            title: "Write the hook from the support inbox",
            text: "The strongest opening line for a release video is the complaint the feature fixes, in the words users already used. Pull it from a ticket or a changelog request thread — it is pre-tested copy, and it tells existing users instantly that this release is for them.",
          },
        },
      ],
      faqs: [
        {
          q: "How long should a feature release video be?",
          a: "30–60 seconds for one feature: roughly 5 seconds on the old pain, 10 on the before workflow, 25 on the new workflow end to end, and the rest on the result and next step. If a release needs more, split it into a short series of one-job videos rather than stretching a single film.",
        },
        {
          q: "Does every release need a video?",
          a: "No. Film the releases users will feel: workflow changes, new capabilities, and fixes for repeated complaints. Patch notes, minor UI polish and behind-the-scenes work belong in the written changelog. A useful rule is that if the change alters what a user clicks, it earns a video; if it does not, text is enough.",
        },
        {
          q: "What is the difference between a feature release video and a launch video?",
          a: "A launch video announces a product or major version to people who may never have used it, so it sells the overall promise. A feature release video speaks to existing users about one change, so it contrasts before and after and ends at the exact screen where the feature lives. Same production skills, different audience and structure.",
        },
        {
          q: "Can feature release videos be batched?",
          a: "Yes, and they should be. A monthly batch shares demo data, style, voice, captions and one review round, so the series stays consistent and cheaper per video than one-off commissions. Prepare demo access, the feature list and approved claims in advance so the batch run is not blocked on inputs.",
        },
      ],
    },
  },
  {
    slug: "how-many-videos-saas-help-centre-need",
    title: "How Many Videos Does a SaaS Help Centre Need?",
    headline: "Plan a tutorial library by user job — starter set, batching, and maintenance.",
    excerpt:
      "A SaaS help centre does not need a video for every feature. This guide shows how to plan a tutorial library by user job: the 5–8 video starter set, when to expand, how to batch production, and how to keep videos current as the product changes.",
    metaDescription:
      "How many help centre videos does a SaaS need? Plan by user job: starter set, expansion rules, batching and maintenance for a tutorial library.",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    readingTime: "7 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/Rp3mJA9otic/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Help Centre Videos",
      "SaaS Tutorials",
      "Onboarding",
      "Tutorial Library",
      "Screencast",
    ],
    content: {
      intro: [
        "Ask how many videos a SaaS help centre needs and most teams answer from their feature list: one video per feature, one per settings screen, one per integration. That is how libraries balloon into forty videos nobody watches — while the five questions your support inbox answers every week still have no video at all.",
        "A help-centre library should be planned by user job, not by feature. This guide gives you a starter set, a rule for when to add more, a way to batch production so a library is affordable, and a maintenance habit so videos do not quietly go stale. It builds on our [SaaS onboarding video best practices](/blog/saas-onboarding-video-best-practices) guide, which covers the welcome, setup and first-task videos that sit in front of the help centre.",
      ],
      summaryBox: {
        headline: "The short answer",
        points: [
          "Starter set: 5–8 videos covering getting started, setup blockers, and the 2–3 core workflows",
          "Expand only from evidence: repeat support questions and repeated onboarding drop-off points",
          "One video = one user job, titled in the user's words (“How do I…?”), not the feature name",
          "Batch by screen area: record a set in one production run instead of commissioning one-offs",
          "Every video gets an owner and a review trigger; stale videos are re-recorded or retired",
        ],
      },
      sections: [
        {
          id: "plan-by-user-job",
          heading: "1. Plan by user job, not by feature list",
          body: [
            "Users do not open a help centre to admire your feature set. They arrive mid-task, stuck on one job. So the library's table of contents should read like their questions, grouped into five shelves: getting started, setup, core workflows, troubleshooting, and feature updates. If a proposed video does not sit on one of those shelves with a real question attached, it is probably a feature tour in disguise.",
          ],
          table: {
            headers: ["Shelf", "User's question", "Example video title"],
            rows: [
              ["Getting started", "What do I do first?", "Set up your workspace and invite your team"],
              ["Setup", "Why won't this connect / verify?", "Connect your calendar and fix sync errors"],
              ["Core workflows", "How do I do the main job?", "Build your first automation, step by step"],
              ["Troubleshooting", "Why did this fail?", "Why your import failed — and how to fix the file"],
              ["Feature updates", "What changed?", "What's new: bulk editing in the dashboard"],
            ],
          },
        },
        {
          id: "starter-set",
          heading: "2. The starter set: 5–8 videos that cover most questions",
          body: [
            "For most SaaS products, the first library is smaller than teams expect: one getting-started video, one or two setup videos for the blockers that stop activation, two or three core-workflow tutorials, and one troubleshooting video for the single most common failure. Five to eight videos, each answering a question you can point to in your support inbox or onboarding calls.",
            "Core-workflow videos are the backbone. They show one complete job in the real interface — trigger to result — at a pace a new user can follow with the product open beside the video. This automation walkthrough is the pattern: a multi-step workflow shown end to end, with the canvas, connections and execution result all visible, rather than a narrated tour of menus:",
          ],
          video: {
            videoId: "2ZtQX_lXHOs",
            title: "Prim Automation — Workflow Tutorial",
            subtitle: "Core-workflow example: one job, shown trigger to result",
          },
          listItems: [
            "Getting started (1): signup to first result — the first-task pathway",
            "Setup (1–2): integrations, permissions, imports — whatever blocks activation",
            "Core workflows (2–3): the jobs users repeat weekly, one video each",
            "Troubleshooting (1): the failure your inbox sees most, fixed on screen",
          ],
        },
        {
          id: "when-to-expand",
          heading: "3. When to expand: let repeat questions vote",
          body: [
            "A mature library grows by evidence, not by roadmap. The expansion rule is simple: when the same “how do I…?” question keeps arriving — in support tickets, onboarding calls, or community threads — that question has earned a video. When a question is asked once, answer it in text and move on.",
            "This keeps the library honest in both directions. You never produce a video for a feature nobody uses, and you never leave a proven repeat question answered only by a support agent's time. It also gives you the titles for free: use the user's own wording, because that is what the next user will type into your help-centre search.",
            "Some workflows also earn a longer, guided treatment because the job itself is multi-stage. A claim-assessment flow, for example, has to carry the viewer through a long questionnaire to a calculated result without losing them — the video's job is pacing and clarity across the whole form, not any single screen:",
          ],
          video: {
            videoId: "gOwL0pCTMtU",
            title: "Painworth — Claim Assessment Walkthrough",
            subtitle: "Long-workflow example: one multi-stage job, carried to the result",
          },
        },
        {
          id: "batching",
          heading: "4. Batch production: a library is cheaper than one-offs",
          body: [
            "Commissioned one at a time, help videos are slow and inconsistent: every video re-pays the setup cost of demo data, brand treatment, voice, captions and review. Batched by screen area — all dashboard workflows together, all settings and setup together — the same library is recorded in one production run with one style, one demo account state, and one review round.",
            "Batching also makes updates cheaper later. If each video is recorded in clean segments (intro, steps, result) rather than one continuous take, a UI change usually means re-recording one segment, not the whole video. Ask for that structure in the brief; our [how to brief a video studio](/blog/how-to-brief-a-video-studio) checklist covers the demo account, claims approval and assets that make a batch run smoothly.",
            "A platform with several connected jobs — scheduling, engagement, tracking — is exactly where batching pays off: each job gets its own focused video, but they share one visual system, so users moving between them never feel they have changed products:",
          ],
          video: {
            videoId: "Rp3mJA9otic",
            title: "eatNgage — Virtual Engagement Platform Demo",
            subtitle: "Connected-jobs example: separate workflows, one visual system",
          },
        },
        {
          id: "maintenance",
          heading: "5. Maintenance: every video needs an owner and a trigger",
          body: [
            "The fastest way to destroy trust in a help centre is a video showing last year's interface. Maintenance is not a big project; it is a small habit. Each video gets a named owner on your team and a review trigger: a UI change in its screen area, a renamed feature, or a quarterly stale check, whichever comes first.",
          ],
          listItems: [
            "Owner per video: one person who notices when the screens change",
            "Review trigger: UI redesign, feature rename, or quarterly check",
            "Fix in order: re-record the changed segment, update captions, keep the same URL",
            "Retire honestly: if a workflow is gone, remove the video rather than leaving it to mislead",
            "Length discipline: if a fix makes a video sprawl, split it by job instead — see [how long a SaaS onboarding video should be](/blog/how-long-should-saas-onboarding-video-be)",
          ],
        },
        {
          id: "cost",
          heading: "What a starter library costs to build",
          body: [
            "With us, a single screencast tutorial is $137 per 60 seconds during the 30% sale until 31 Dec 2026 (regular $195), with 24–48 hour turnaround per video. A starter set of five short tutorials therefore sits in the hundreds, not the thousands — and batching them in one run keeps style and review in one place. If you are launching at the same time, the Launch + Onboarding package ($839 on sale until 31 Dec 2026, regular $1,199) bundles three master videos plus five social edits in three formats (18 files) in 2–5 business days, which covers the launch film and the first teaching set together.",
            "See the full breakdown on the [pricing page](/pricing), how the format works on our [screencast tutorial service](/services/screencast-tutorials) page, or send your five most-asked support questions via the [contact page](/contact) — that list is the starter library, and we will quote it as a batch.",
          ],
          callout: {
            type: "tip",
            title: "Start from your inbox, not your roadmap",
            text: "Pull your last 50 support conversations and tally the repeat “how do I…?” questions. The top five are your starter set, in the users' own words. Everything else can wait for evidence.",
          },
        },
      ],
      faqs: [
        {
          q: "How many help centre videos does a SaaS need at launch?",
          a: "Five to eight for most products: one getting-started video, one or two setup videos for activation blockers, two or three core-workflow tutorials, and one troubleshooting video for the most common failure. Expand only when repeat support questions prove the need.",
        },
        {
          q: "Should help videos be batched or made one at a time?",
          a: "Batched, by screen area. One production run shares demo data, style, voice, captions and a single review round, so the library is faster, more consistent and cheaper per video than one-off commissions. Segment-based recording also makes later UI updates a partial re-record instead of a remake.",
        },
        {
          q: "How often should help centre videos be updated?",
          a: "On trigger, not just on schedule: whenever the interface in that screen area changes or a feature is renamed, plus a quarterly stale check as a backstop. Give every video a named owner so changes are noticed, and retire videos for workflows that no longer exist.",
        },
        {
          q: "Do help videos belong in the help centre or inside the product?",
          a: "Both, from the same files. The help centre is where users search with a question; in-app placement (empty states, tooltips, onboarding checklists) catches them before they leave to search. Produce once, place in both, and keep one canonical version so updates propagate.",
        },
      ],
    },
  },
  {
    slug: "saas-product-launch-video-checklist",
    title: "SaaS Product Launch Video Checklist: Assets & Order",
    headline: "The hero film, teaser, announcement and social cuts a launch actually needs — and the order to post them.",
    excerpt:
      "A SaaS launch needs more than one film. This checklist covers the hero launch video, teaser, announcement post, feature spotlight, Product Hunt and homepage use, captions, formats, and the posting order that ties them together.",
    metaDescription:
      "SaaS product launch video checklist: hero film, teaser, announcement, feature spotlight, Product Hunt use, captions, formats and posting order.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingTime: "7 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/GCy-uIpd3kw/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Product Launch",
      "SaaS Marketing",
      "Launch Videos",
      "Product Hunt",
      "Video Strategy",
    ],
    content: {
      intro: [
        "Most SaaS launches do not fail because the launch film was weak. They fail because the film was the only asset: nothing to tease with the week before, nothing vertical for social on the day, no captioned cut for the homepage, and no follow-up feature video once the announcement spike passed.",
        "This checklist treats a launch as a small asset sequence rather than a single video. It covers what to make, what each piece is for, where it goes — homepage, Product Hunt, social, email, help centre — and the order to post them in. Every item maps to a file you can plan, brief and check off before launch day, not improvise during it.",
      ],
      summaryBox: {
        headline: "The launch asset sequence, in one screen",
        points: [
          "Hero launch film (30–60s): the one story — problem, product, payoff — for homepage and Product Hunt",
          "Teaser cut (6–15s): one striking moment, posted days before launch, no feature list",
          "Announcement cut: the hero film captioned and cropped for each social channel on launch day",
          "Feature spotlight (30–60s): one workflow in depth, posted after the announcement",
          "Captions on every public cut; 16:9, 1:1 and 9:16 exports checked for UI legibility",
          "Posting order: teaser → announcement → hero on homepage/Product Hunt → feature spotlight → onboarding/help follow-up",
        ],
      },
      sections: [
        {
          id: "asset-sequence",
          heading: "1. Plan the sequence, not a single film",
          body: [
            "Before briefing anyone, list the assets and the job of each one. If two assets do the same job for the same audience on the same day, cut one. The table below is the default sequence we recommend for a SaaS product or major feature launch:",
          ],
          table: {
            headers: ["Asset", "Length", "Job", "Where it goes"],
            rows: [
              ["Teaser cut", "6–15s", "Create curiosity; one moment only", "Social, email header, community posts"],
              ["Hero launch film", "30–60s", "Tell the whole story: problem → product → payoff", "Homepage hero, Product Hunt, launch post"],
              ["Announcement cuts", "15–30s each", "Carry the news natively on each channel", "LinkedIn, X, YouTube Shorts, Instagram"],
              ["Feature spotlight", "30–60s", "Prove one workflow end to end", "Blog/changelog, social, sales follow-up"],
              ["Onboarding or help video", "1–3 min", "Teach the first task after sign-up", "Help centre, onboarding email, in-app"],
            ],
          },
        },
        {
          id: "hero-film",
          heading: "2. The hero launch film: one story, real product",
          body: [
            "The hero film is the asset everything else is cut from, so it carries the full story in under a minute: the problem in the viewer's own terms, the product solving it on screen, and the visible result. Open inside the product, not on a logo animation — launch viewers decide in the first seconds whether this is for them.",
            "Keep it to one primary viewer and one action. A launch film that tries to speak to founders, developers and operations teams at once usually convinces none of them; the feature spotlight and help videos are where secondary audiences get their depth. This 27-second launch promo is an example of the format — premium positioning and the core workspace story, with no attempt to teach the product:",
          ],
          video: {
            videoId: "ruSnnvafJdc",
            title: "Orbitra One — SaaS Product Launch Promo",
            subtitle: "Hero-film example: positioning and story first, teaching later",
          },
          listItems: [
            "Script locked before production: every claim approved in writing (see [how to brief a video studio](/blog/how-to-brief-a-video-studio))",
            "Real product UI or faithful rebuilt UI — never stock footage standing in for your software",
            "One clear end card: product name, one-line promise, single call to action",
            "Master exported clean (no burned-in captions) plus a captioned version for muted autoplay",
          ],
        },
        {
          id: "teaser-and-announcement",
          heading: "3. Teaser first, announcement on the day",
          body: [
            "The teaser is not a trailer with a feature list. It is one striking moment — the dashboard resolving, the automation firing, the before/after — cut to 6–15 seconds and posted two to five days before launch with a date or a waitlist link. Its only job is to make the announcement post feel like the second chapter, not the first time anyone has heard of you.",
            "On launch day, post announcement cuts made for each channel rather than one file resized everywhere: vertical 9:16 for Shorts and Reels, square 1:1 where the feed crops, and 16:9 for LinkedIn and YouTube. Check each crop for UI legibility — a dashboard shrunk into a vertical frame with unreadable text is worse than a tighter crop on the one workflow that matters. An AI platform launch like this one shows why the moment matters more than the explanation at announcement stage:",
          ],
          video: {
            videoId: "fQ7YXzamRvQ",
            title: "Nexus AI Platform — SaaS Product Launch Promo",
            subtitle: "Announcement-stage example: make the invisible workflow visible",
          },
        },
        {
          id: "product-hunt-homepage",
          heading: "4. Product Hunt and homepage: the same film, two contexts",
          body: [
            "On Product Hunt, the hero film sits above the fold of your launch page and is watched by people deciding in seconds whether to upvote, comment or click through. It needs captions or on-screen text that carries the story muted, a thumbnail that shows the product rather than a logo, and a first comment that links the feature spotlight for anyone who wants depth.",
            "On your homepage, the same film does a slower job: it supports the headline for visitors who arrive weeks after launch. Place it where it answers 'what does this actually look like?' — beside or directly under the hero copy — and make sure the page still makes sense if the video never plays. A launch film for a hosting product, for example, has to show deployment happening, not just claim speed:",
          ],
          video: {
            videoId: "GCy-uIpd3kw",
            title: "Landwind — Cloud Hosting SaaS Launch Film",
            subtitle: "Homepage example: show the technical claim happening on screen",
          },
          listItems: [
            "Thumbnail: product UI visible, minimal text, readable at small size",
            "Captions checked against the script, not left as unedited auto-captions",
            "File size and poster frame set so the homepage stays fast before anyone presses play",
            "Alt text / surrounding copy that describes the film for search engines and screen readers",
          ],
        },
        {
          id: "feature-spotlight",
          heading: "5. After the spike: the feature spotlight",
          body: [
            "Launch attention decays fast. The feature spotlight — one workflow shown end to end in 30–60 seconds — is the asset that keeps working: it goes in the changelog or launch blog post, gets sent to trial users who did not activate, and gives sales something concrete to share. Plan it during the launch brief, while the demo account and script approvals are already in place, rather than commissioning it from scratch a month later. For the repeatable version of that spotlight, see our [feature release video format](/blog/feature-release-videos-saas-changelog) guide.",
            "If the launch brings new users into the product, pair the spotlight with an onboarding or help-centre video for the first task. Announcement gets people in; teaching is what keeps them. Our [walkthrough examples by buyer job](/blog/top-saas-product-walkthrough-examples) guide shows how launch, feature and onboarding films differ in structure.",
          ],
        },
        {
          id: "captions-formats",
          heading: "6. Captions, formats and file checklist",
          body: [
            "Most launch viewing starts muted, in a feed, on a phone. Captions are therefore part of the deliverable, not an afterthought — and they must be checked against the approved script, because auto-captions routinely mangle product names and technical terms. Export every social cut in the formats its channel actually uses, and watch each one at phone size before launch day.",
          ],
          listItems: [
            "Hero master: 16:9, clean (no burned-in captions) + captioned version",
            "Social edits: 16:9, 1:1 and 9:16, captions burned in, UI legible at phone size",
            "Teaser: vertical and square, one moment, end card with date or link",
            "Thumbnail/poster frame for homepage, Product Hunt and YouTube",
            "Caption file (.srt) for the hero film, checked against the script",
            "Filenames that say what each file is — channel, format, captions — so launch day is posting, not hunting",
          ],
        },
        {
          id: "posting-order",
          heading: "7. Posting order: a simple launch-week sequence",
          body: [
            "A workable default sequence: teaser two to five days out; announcement cuts and the Product Hunt/homepage hero on launch morning; a founder or team post later that day linking the hero film; the feature spotlight two to four days after launch, once real questions from comments tell you which workflow people want to see; then the onboarding/help video in the first follow-up email to new sign-ups.",
            "Whatever order you choose, decide it before launch week and prepare the copy alongside the files. Launch day should be spent replying to comments and fixing real problems, not exporting crops.",
          ],
        },
        {
          id: "package-mapping",
          heading: "How this maps to a fixed-price package",
          body: [
            "This checklist is exactly what our Product Launch package is built around: one launch film plus three social edits, each exported in 16:9, 1:1 and 9:16 — ten finished files — delivered in 2–5 business days. It is $524 during the 30% sale until 31 Dec 2026 (regular $749). If you also need the onboarding teaching bundled in, the Launch + Onboarding package covers three masters plus five social edits in three formats (18 files) at $839 on sale (regular $1,199).",
            "See the full breakdown on the [pricing page](/pricing), compare launch films on the [Orbitra One case page](/work/orbitra-one-saas-promo), or read how the format works on our [SaaS walkthrough video service](/services/saas-walkthrough-video) page. To start, send your launch date and feature list via the [contact page](/contact) — the brief checklist above is everything we need to quote and schedule it.",
          ],
          callout: {
            type: "tip",
            title: "Book production backwards from launch day",
            text: "Count back from the launch date: script approval, production (2–5 business days for a package), your review round, then teaser posting two to five days before launch. If that chain does not fit, cut assets from the sequence — do not cut the review round.",
          },
        },
      ],
      faqs: [
        {
          q: "How long should a SaaS product launch video be?",
          a: "30–60 seconds for the hero film is the practical range: long enough to show problem, product and payoff, short enough to hold a launch-day viewer. Teasers run 6–15 seconds, announcement cuts 15–30 seconds, and the feature spotlight can use the full minute on one workflow.",
        },
        {
          q: "Do I need separate videos for Product Hunt and my homepage?",
          a: "Usually not. One hero film serves both, provided it carries the story muted with captions or on-screen text, has a product-led thumbnail, and is surrounded by copy that works if it never plays. What differs is the supporting material: a first comment and feature link on Product Hunt, headline support on the homepage.",
        },
        {
          q: "What formats should launch social cuts be exported in?",
          a: "16:9 for LinkedIn and YouTube, 1:1 for square feed placements, and 9:16 for Shorts, Reels and TikTok — each with captions burned in and the crop checked so product UI stays legible at phone size.",
        },
        {
          q: "How far ahead of launch should production start?",
          a: "Work backwards: teaser posting two to five days before launch, your review round before that, and 2–5 business days of package production before that, with the script approved before production begins. Two to three weeks of total lead time is comfortable; the checklist above shows what to prepare so production is not waiting on assets or approvals.",
        },
      ],
    },
  },
  {
    slug: "how-to-brief-a-video-studio",
    title: "How to Brief a Video Studio: What to Prepare Before Production",
    headline: "The demo account, assets, and approvals that keep a SaaS video on schedule.",
    excerpt:
      "A good explainer or walkthrough video is mostly decided before recording starts. Here is exactly what to prepare — demo access, feature list, brand assets, claims approval, and review process — so production does not stall halfway.",
    metaDescription:
      "How to brief a video studio for a SaaS explainer or walkthrough: demo account, feature list, brand assets, claims approval, script inputs, and review process.",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readingTime: "6 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/gOwL0pCTMtU/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Video Production",
      "SaaS Marketing",
      "Product Walkthroughs",
      "Explainer Videos",
    ],
    content: {
      intro: [
        "Most video projects do not stall in editing. They stall waiting for a demo login that works, a logo file nobody can find, or a claim that legal has not approved. A clear brief removes those delays before production starts — and it is the single biggest factor in whether a two-to-five-business-day package actually ships in two to five business days.",
        "This guide is the checklist we wish every client sent on day one: what to prepare, in what form, and the red flags that tell you a studio is not asking the right questions.",
      ],
      summaryBox: {
        headline: "The brief, in one screen",
        points: [
          "A working demo account with realistic data — not production credentials",
          "One primary viewer and one action the video must drive",
          "A ranked feature list: must-show, nice-to-show, do-not-show",
          "Brand assets in editable form: logo, colours, fonts, product screenshots",
          "Every claim approved in writing before the script is locked",
          "One named reviewer who can approve script and final cut",
        ],
      },
      sections: [
        {
          id: "demo-account",
          heading: "1. A demo account the studio can actually record",
          body: [
            "If the video shows your product, the studio needs to click through it. Provide a dedicated demo or staging account loaded with realistic sample data — names, numbers, and content that look like a real customer's, with nothing confidential on screen.",
            "Check the account yourself before sending it: log in from a clean browser, confirm every screen in the feature list is reachable, and make sure no two-factor prompt, expired trial banner, or empty-state screen will appear mid-recording. If parts of the product are unfinished, say so in the brief; a good studio can frame around them, but only if it knows in advance.",
          ],
          listItems: [
            "Demo/staging login (never production credentials or real customer data)",
            "Sample data that tells the story: a populated dashboard beats an empty one",
            "A note on any screen that must not be shown (unreleased features, internal tools)",
            "Access that stays valid for the whole production window, plus revisions",
          ],
        },
        {
          id: "audience-and-action",
          heading: "2. One viewer, one action",
          body: [
            "The brief should name a single primary viewer — for example, an operations manager evaluating your tool against a spreadsheet — and the single action the video exists to drive: start a trial, book a demo, activate a feature, or stop filing support tickets about one workflow.",
            "Everything else is secondary. When a script tries to speak to founders, end users, and investors at once, it ends up convincing none of them. If you genuinely need different messages for different viewers, that is a case for a package of shorter videos, not one longer one.",
          ],
        },
        {
          id: "feature-list",
          heading: "3. A ranked feature list, not a feature dump",
          body: [
            "List the features in three tiers: must-show (the video fails without them), nice-to-show (include if time allows), and do-not-show (unreleased, deprecated, or legally sensitive). For each must-show feature, add one line on the outcome it creates for the viewer — the result on screen matters more than the clicks that produce it.",
            "A dense, multi-step workflow is not a problem if the brief identifies where the payoff lands. In this LegalTech walkthrough, for example, the value is the settlement estimate at the end, so production can move quickly through the questionnaire stages and slow down at the result:",
          ],
          video: {
            videoId: "gOwL0pCTMtU",
            title: "Painworth LegalTech Claim Assessment Platform",
            subtitle: "Workflow example: fast through data entry, slow at the payoff",
          },
        },
        {
          id: "brand-assets",
          heading: "4. Brand assets in editable form",
          body: [
            "Send the logo as SVG or transparent PNG, brand colours as hex codes, and font names (or font files if they are licensed for this use). If the video needs product screenshots beyond what the demo account shows, export them at the largest size available rather than screenshotting a compressed slide deck.",
            "Also flag anything the studio must match: an existing video style, a voiceover accent or gender preference, caption requirements, and the aspect ratios you need — a homepage hero, a help-centre embed, and a vertical social cut are different deliverables, and naming them in the brief is cheaper than re-rendering later.",
          ],
        },
        {
          id: "claims-approval",
          heading: "5. Claims approved before the script locks",
          body: [
            "Any number, comparison, or outcome claim in the script — time saved, tickets reduced, accuracy improved — needs an owner on your side who can approve it in writing. Send the approved wording, or the source the studio may cite, with the brief.",
            "This protects you twice: the video stays accurate, and production does not stop at the final cut while a claim is re-checked. If a claim cannot be substantiated, a good studio will rewrite around the workflow instead of inventing a statistic.",
          ],
          callout: {
            type: "warning",
            title: "Red flag",
            text: "If a studio offers to add impressive-sounding results or testimonials you did not provide, walk away. Invented proof in a sales video is a liability, not an asset.",
          },
        },
        {
          id: "review-process",
          heading: "6. One reviewer, agreed checkpoints",
          body: [
            "Name one person who can approve the script and the final cut, and agree the checkpoints up front: typically script approval, then a first cut, then final delivery with captions and formats. Consolidated feedback from one reviewer keeps revisions fast; contradictory notes from five stakeholders are the most common cause of slippage we see.",
            "State your deadline and what drives it — a launch date, a Product Hunt day, a help-centre migration. A studio that knows the real deadline can sequence script, recording, and review around it instead of discovering it at the end.",
          ],
          listItems: [
            "See how the checkpoints work in practice: [our production process](/process)",
            "Compare package and single-video scope: [transparent pricing](/pricing)",
            "Help-centre and tutorial libraries: [screencast tutorial service](/services/screencast-tutorials)",
            "Product tours and demos: [SaaS walkthrough video service](/services/saas-walkthrough-video)",
            "Ready to brief us? [Start a project](/contact) with the checklist above",
          ],
        },
      ],
      faqs: [
        {
          q: "How long does production take once the brief is ready?",
          a: "With demo access, assets, and claims approved up front, our packages run 2–5 business days and a single screencast tutorial typically 24–48 hours. Most overruns trace back to missing access or unapproved claims, which is exactly what this checklist prevents.",
        },
        {
          q: "Do I need a finished script before contacting a studio?",
          a: "No. Send the viewer, the action, and the ranked feature list; scripting is part of production. If you already have a draft script, include it — it is useful input, and the studio can tighten it for voiceover timing and on-screen pacing.",
        },
        {
          q: "What if my product is not finished yet?",
          a: "Say which screens are final and which are mockups. A studio can record finished flows, recreate unfinished ones as clean UI animation, and label anything conceptual — as long as the brief is honest about what exists today.",
        },
        {
          q: "Who should review the video on our side?",
          a: "One named approver who knows the product and can sign off claims. Others can comment, but their notes should reach the studio consolidated through that person, at the agreed checkpoints.",
        },
      ],
    },
  },
  {
    slug: "top-saas-product-walkthrough-examples",
    title: "8 SaaS Product Walkthrough Examples by Buyer Job",
    headline: "Launch, feature, onboarding and technical-workflow walkthroughs — and what to copy from each.",
    excerpt:
      "Eight SaaS product walkthrough examples grouped by the job they have to do — launch, feature release, onboarding and technical workflow — with a practical note on what to copy from each one.",
    metaDescription:
      "8 SaaS product walkthrough examples grouped by buyer job: launch, feature, onboarding and technical workflow, with what to copy from each film.",
    publishedAt: "2026-09-28",
    updatedAt: "2026-12-23",
    readingTime: "9 min read",
    category: "Case Studies",
    featuredImage: "https://img.youtube.com/vi/2ZtQX_lXHOs/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Walkthrough Examples",
      "SaaS Onboarding",
      "Product Demos",
      "Screen Recording Tips",
      "UI Video Production",
    ],
    content: {
      intro: [
        "A great SaaS walkthrough does not just show what buttons exist in your software — it shows a specific viewer completing a specific job, and makes the result feel close.",
        "That is why this guide is grouped by buyer job rather than by industry. A launch film, a feature-release walkthrough, an onboarding tutorial and a technical-workflow demo are four different assets: they open differently, they pace differently, and they end with a different next step. Copying the wrong one is how teams end up with a beautiful film that teaches nothing, or a thorough tutorial nobody watches on launch day.",
        "Below are eight examples from our own portfolio, grouped into those four jobs. Each one says why it works for that job and what to copy if you are planning a similar video. Where a film is a portfolio example rather than a client commission, it is described as an example only — no outcome is claimed for it.",
      ],
      summaryBox: {
        headline: "Pick the Example That Matches Your Job",
        points: [
          "Launch: Framer — a design-led motion explainer that sells feel and speed before it teaches anything.",
          "Feature release: Mergewell and Zestbrief — one workflow, shown end to end, in under 40 seconds each.",
          "Onboarding: Prim Automation, Painworth and Muscle Coach — first-task teaching where clarity beats pace.",
          "Technical workflow: Vaultline and METRADE — dense, expert screens made legible by isolating one thing at a time.",
          "Shared craft: open inside the product, zoom to the action, smooth the cursor, and end with one clear next step.",
        ],
      },
      sections: [
        {
          id: "all-8-at-a-glance",
          heading: "All 8 Examples at a Glance",
          body: [
            "Method: these are ExplainerAce portfolio films grouped by buyer job, checked 23 Dec 2026. No client outcome is claimed for any example. Start with the row that matches your job, then read that breakdown below.",
          ],
          table: {
            headers: ["Example", "Buyer job", "Length", "What to copy"],
            rows: [
              ["Framer", "Launch", "51s", "Let motion prove taste"],
              ["Mergewell", "Feature release", "39s", "Animate the mechanism"],
              ["Zestbrief", "Feature release", "39s", "Lead with the finished result"],
              ["Prim Automation", "Onboarding", "See case page", "Teach one branch at a time"],
              ["Painworth", "Onboarding", "See case page", "Compress the form, dwell on the answer"],
              ["Muscle Coach", "Onboarding", "See case page", "Frame mobile as mobile"],
              ["Vaultline", "Technical workflow", "41s", "Isolate one dense screen at a time"],
              ["METRADE", "Technical workflow", "See case page", "Make expert data legible"],
            ],
          },
        },
        {
          id: "start-with-the-job",
          heading: "Start With the Job, Not the Format",
          body: [
            "Before choosing a style, decide which of these four jobs the video has to do. The table is the whole guide in miniature; the examples that follow show each row in practice.",
          ],
          table: {
            headers: ["Buyer job", "Viewer is asking", "Open with", "End with"],
            rows: [
              ["Launch", "What is this and why now?", "The outcome and the product's feel", "Visit the product / join the launch"],
              ["Feature release", "What changed and how do I use it?", "The before state, briefly", "Try the new workflow"],
              ["Onboarding", "How do I complete my first task?", "The exact starting screen", "The completed first task"],
              ["Technical workflow", "Will this hold up in my stack?", "A real, dense working screen", "Book a technical look / read the docs"],
            ],
          },
        },
        {
          id: "launch-framer",
          heading: "Launch — Framer: Selling Feel Before Features",
          body: [
            "Category: Web software and UI motion design. This 51-second motion explainer rebuilds the interface as animated layers, so cards, panels and deployments move with the fluidity the product itself promises.",
            "Why it works for a launch: the audience is design-literate, so the film's own craft is the argument. Kinetic typography carries the feature messages in rhythm with the soundtrack instead of a voiceover listing them, and no time is spent teaching a workflow the viewer has not bought into yet.",
            "What to copy: if your buyers judge you on taste, let the motion prove it — rebuild key UI moments as clean animation, keep one idea per beat, and save the step-by-step teaching for a separate onboarding video. See the [Framer case page](/work/framer-saas-explainer) for the production detail.",
          ],
          video: {
            videoId: "jzb-LpUo2i8",
            title: "Framer SaaS Motion Graphics Explainer",
            subtitle: "A 51-second launch-style motion explainer — feel and speed first, teaching later.",
            category: "SaaS Explainer",
            duration: "0:51",
            projectId: "framer-saas-explainer",
          },
        },
        {
          id: "feature-mergewell",
          heading: "Feature Release — Mergewell: One Workflow, Watched End to End",
          body: [
            "Category: Developer tooling and backlog automation. In 39 seconds the film shows automated pull-request queuing: branches form, collide and clear in an animated git tree, while dashboard readouts anchor the story in queue health.",
            "Why it works for a feature: a merge queue is abstract until you watch a conflict resolve. Animating the mechanism — rather than narrating over a static dashboard — lets engineering managers check the mechanics are right while non-technical viewers still follow the story.",
            "What to copy: for a feature release, show the before state for a beat, run the new workflow once without detours, and land on the visible result. One workflow per film; a second feature gets its own cut. The [Mergewell case page](/work/mergewell-dev-backlog-saas) breaks down how this one was built.",
          ],
          video: {
            videoId: "dYvGjP_Bi60",
            title: "Mergewell — GitHub PR & Agile Backlog Automation SaaS",
            subtitle: "A 39-second feature walkthrough: watch the merge queue resolve, then read the result.",
            category: "SaaS Walkthrough",
            duration: "0:39",
            projectId: "mergewell-dev-backlog-saas",
          },
        },
        {
          id: "feature-zestbrief",
          heading: "Feature Release — Zestbrief: The Result Is the Hook",
          body: [
            "Category: AI meeting intelligence. This 39-second walkthrough moves from meeting audio to summary to synced action items, using focal zooms and callouts to keep each step readable at speed.",
            "Why it works for a feature: it opens on the artefact the buyer wants — the finished summary and action list — then shows just enough of the path to make that result believable. Nothing is claimed that the screen does not show.",
            "What to copy: lead with the output, then rewind through the two or three steps that produced it. If a step cannot be shown honestly on screen, cut it rather than narrating around it. See the [Zestbrief case page](/work/zestbrief-ai-meeting-saas).",
          ],
          video: {
            videoId: "M5CJdH4k8wU",
            title: "Zestbrief — AI Meeting Summaries & Action Items SaaS Walkthrough",
            subtitle: "A 39-second feature walkthrough: audio to summary to synced action items.",
            category: "SaaS Walkthrough",
            duration: "0:39",
            projectId: "zestbrief-ai-meeting-saas",
          },
        },
        {
          id: "onboarding-prim",
          heading: "Onboarding — Prim Automation: Making a Canvas Feel Safe",
          body: [
            "Category: Workflow and operations automation. Visual builders overwhelm first-time users because the screen holds dozens of connectors, triggers and settings at once. This walkthrough pans across the canvas, zooms into the primary webhook trigger, then expands to the multi-branch execution.",
            "Why it works for onboarding: it teaches in the order a new user acts — start at one trigger, follow one branch, then see the whole. Precise focal zooms and connection-snap sound design keep attention on the step being taught.",
            "What to copy: slow the cursor slightly before a drag-and-drop lands, so the viewer can anticipate the result, and never teach two branches at once. The [Prim Automation case page](/work/prim-automation) has the full breakdown, and our [screencast tutorial service](/services/screencast-tutorials) covers this kind of teaching film.",
          ],
          callout: {
            type: "tip",
            title: "Production Craft",
            text: "When showing drag-and-drop or node connectors, slow down the cursor by about 20% right before dropping a block. The micro-pause gives the viewer's brain time to anticipate the result.",
          },
        },
        {
          id: "onboarding-painworth",
          heading: "Onboarding — Painworth: Fast-Forward the Form, Slow Down for the Answer",
          body: [
            "Category: LegalTech claim assessment. The workflow is a dense multi-step questionnaire, so the walkthrough fast-forwards the data entry and zooms in on the instant assessment result.",
            "Why it works for onboarding: new users fear the long form, not the answer. Compressing the tedious steps while keeping them visible tells the viewer the process is manageable, and dwelling on the result tells them why it is worth finishing.",
            "What to copy: keep every step on screen so the process feels honest, but spend your seconds where the value appears. See the [Painworth case page](/work/painworth-legaltech).",
          ],
        },
        {
          id: "onboarding-muscle-coach",
          heading: "Onboarding — Muscle Coach: Teaching Inside a Phone Frame",
          body: [
            "Category: Mobile app and client-coaching software. The walkthrough shows programme creation, client check-ins and analytics inside clean device framing, with tap gestures animated so each action is easy to follow.",
            "Why it works for onboarding: mobile interfaces are small, so the framing does the teaching — one screen at a time, taps made visible, no distracting background competing with the workflow.",
            "What to copy: if your product is used on a phone, record and frame it as a phone, enlarge the tap targets in post, and keep each screen on long enough to be read. The film sits in our portfolio as the [Muscle Coach case page](/work/muscle-coach-app).",
          ],
        },
        {
          id: "technical-vaultline",
          heading: "Technical Workflow — Vaultline: One Alert, From Noise to Resolution",
          body: [
            "Category: DevSecOps and cloud telemetry. Security dashboards are walls of metrics and logs, so this 41-second walkthrough follows a single alert from noise to resolution, with isolated log-stream zooms and telemetry traces showing exactly what the engineer does.",
            "Why it works for technical buyers: it respects their scepticism. The screens are real and dense, the workflow is shown rather than asserted, and the film proves one idea — true threats isolated from background noise — instead of touring every panel.",
            "What to copy: pick one incident, one trace or one query and follow it all the way through. Technical viewers trust a complete path more than a feature montage. See the [Vaultline case page](/work/vaultline-security-telemetry-saas).",
          ],
          video: {
            videoId: "mzJWhxoxiNg",
            title: "Vaultline — Developer Telemetry & Security Platform Walkthrough",
            subtitle: "A 41-second technical walkthrough: one alert followed from noise to resolution.",
            category: "SaaS Walkthrough",
            duration: "0:41",
            projectId: "vaultline-security-telemetry-saas",
          },
        },
        {
          id: "technical-metrade",
          heading: "Technical Workflow — METRADE: Muting Everything Except the Trade",
          body: [
            "Category: Fintech and market analytics. Candlestick charts, order books and live feeds compete for attention, so the walkthrough darkens non-essential tickers and isolates the execution window.",
            "Why it works for technical buyers: density is the product's reality, and hiding it would look evasive. Dimming rather than removing the surrounding data keeps the screen honest while guiding the eye to the one flow being explained.",
            "What to copy: use vignettes and overlays to mute, not delete, the busy parts of your interface, and keep the highlighted path consistent from start to finish. See the [METRADE case page](/work/metrade-promo).",
          ],
        },
        {
          id: "framework-for-success",
          heading: "The 4-Step Framework Behind These Examples",
          body: [
            "Whichever job you picked, the structure underneath these films is the same:",
          ],
          listItems: [
            "1. The problem state: name the headache in the viewer's own terms — messy backlogs, noisy alerts, a form nobody finishes.",
            "2. The first action: open the real product and take the single quickest step that starts the job.",
            "3. The visible result: show the output on screen — the resolved queue, the summary, the completed first task.",
            "4. One next step: trial, docs, technical call or help-centre article. Pick one; a walkthrough that asks for three things gets none.",
          ],
        },
        {
          id: "which-service-fits",
          heading: "Which Service Fits Your Job?",
          body: [
            "Launch and feature films live on our [SaaS walkthrough video service](/services/saas-walkthrough-video); onboarding and help-centre teaching lives on the [screencast tutorial service](/services/screencast-tutorials). If you need the announcement and the teaching together, that is exactly what the Launch + Onboarding package bundles.",
            "Prices are published, not quoted behind a call: packages are $314 / $524 / $839 during the 30% sale until 31 Dec 2026 (regular $449 / $749 / $1,199), and single videos start at $137 on sale (regular $195). The [pricing page](/pricing) shows every option, and our [explainer video cost guide](/blog/saas-explainer-video-cost-2026) works through package-versus-single examples in full.",
            "Planning a launch rather than a single film? Our [SaaS product launch video checklist](/blog/saas-product-launch-video-checklist) sequences the hero film, teaser, announcement cuts and feature spotlight. To get a walkthrough like these made, start with [how to brief a video studio](/blog/how-to-brief-a-video-studio) so the first draft lands close to the job you actually need done.",
          ],
        },
      ],
      faqs: [
        {
          q: "What is the ideal length for a SaaS product walkthrough video?",
          a: "Match the length to the job. Launch and feature films above run 39–51 seconds because they show one idea. Onboarding and help-centre tutorials can run 2–3 minutes when a multi-step procedure needs teaching without rushing. Our [SaaS onboarding video best practices](/blog/saas-onboarding-video-best-practices) guide covers length and placement in more depth.",
        },
        {
          q: "Should I use 2D animation or real screen recording?",
          a: "Use real screens when buyers need to trust the workflow — onboarding and technical demos especially. Use rebuilt UI animation when the job is launch feel and speed, as in the Framer example, and label anything conceptual honestly in the brief.",
        },
        {
          q: "How do you handle sensitive user data in screen demos?",
          a: "We record in a staging environment populated with realistic mock data, or apply post-production blurs and synthetic overlays, so no real account data appears on screen.",
        },
        {
          q: "Can I commission a walkthrough for my software from ExplainerAce?",
          a: "Yes. Send a project inquiry via the [contact page](/contact) with the job the video has to do — launch, feature, onboarding or technical workflow — and we will reply with the matching package or single-video option from the [pricing page](/pricing).",
        },
      ],
    },
  },
  {
    slug: "ai-ugc-video-ads-cost-roi-guide",
    title: "AI UGC Video Ads vs Traditional Creators: Cost & ROI (2026)",
    headline: "Why high-growth SaaS, mobile apps, and DTC brands are switching to AI-generated UGC and product video ads.",
    excerpt:
      "Tired of spending $2,500+ on creator agencies for inconsistent UGC? Here is the honest breakdown of AI UGC video ads: real production costs ($200–$300/ad), conversion benchmarks, 3-second hook strategies, and how to scale ad testing in 2026.",
    metaDescription:
      "Complete 2026 guide to AI UGC video ads and AI product videos. Compare traditional creator costs vs AI UGC rates ($200–$300/ad), ROI benchmarks, TikTok & Meta hook strategies.",
    publishedAt: "2026-09-29",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "AI Video & Ads",
    featuredImage: "https://img.youtube.com/vi/kqmPTZOBv9k/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "AI UGC Video Ads",
      "AI Product Videos",
      "TikTok Ad Hooks",
      "Meta Reels Ads",
      "SaaS Ad Creative",
      "Video Production ROI",
    ],
    content: {
      intro: [
        "User Generated Content (UGC) has been the gold standard for paid social advertising on TikTok, Instagram Reels, and YouTube Shorts for the past three years. But for SaaS founders and digital product marketers, working with traditional human creators has become an expensive, agonizing bottleneck.",
        "Between agency markups, shipping physical samples or waiting weeks for creators to understand software interfaces, missed deadlines, and inconsistent acting, running a high-velocity ad creative testing pipeline feels nearly impossible.",
        "Enter AI UGC and AI Product Video Ads. Today, hyper-realistic AI creators and dynamic product motion engines allow brands to generate studio-grade, authentic video ads for $200–$300 per ad in 48 hours. Here is how it works, how the numbers compare, and how to deploy it profitably in 2026.",
      ],
      summaryBox: {
        headline: "Why Performance Marketers Are Adopting AI UGC in 2026",
        points: [
          "Cost Efficiency: $200 – $300 per short ad video vs. $2,500 – $5,000+ for creator agencies and talent fees.",
          "Rapid Turnaround: 48 to 72 hours per ad test batch instead of 3 to 4 weeks of creator coordination.",
          "Perfect Message Precision: AI creators speak technical SaaS terms, software workflows, and product features without stumbling or requiring endless reshoots.",
          "Creative Hook Velocity: Test 5 unique 3-second opening hooks against the same core product demo to discover 3x lower customer acquisition costs (CAC).",
        ],
      },
      sections: [
        {
          id: "the-traditional-ugc-problem",
          heading: "The Traditional UGC Dilemma: Why Human Creator Agencies Fail SaaS Brands",
          body: [
            "Traditional UGC was built for low-consideration consumer goods like skincare, water bottles, and protein powder. A creator simply holds the bottle, smiles at the camera, and says 'I'm obsessed with this.'",
            "When applied to B2B software, fintech, automation apps, or technical digital products, this model falls apart completely:",
            "1. Creators Don't Understand Your UI: Asking a freelance lifestyle influencer to explain OAuth token security, drag-and-drop workflow builders, or SQL queries results in painful, unconvincing performances.",
            "2. Extreme Latency: Sourcing creators, negotiating contracts, sending product access, and waiting for draft approvals takes 3 to 5 weeks per batch.",
            "3. Creative Fatigue: Social ad algorithms on Meta and TikTok burn through video creative in 7 to 14 days. If your production pipeline takes a month to produce 2 videos, your ad account will continually suffer from rising cost per click (CPC).",
          ],
          callout: {
            type: "stat",
            title: "Paid Social Performance Metric",
            text: "Ad accounts testing 5+ new video creative angles per month see a 34% lower average customer acquisition cost compared to accounts running the same static ad creatives for 60+ days.",
          },
        },
        {
          id: "what-is-ai-ugc",
          heading: "What Exactly Are AI UGC & AI Product Videos in 2026?",
          body: [
            "Modern AI video production is lightyears beyond the robotic, stiff avatars of 2023. At EXPLAINERACE, our AI UGC and AI Product Video service fuses three cutting-edge production layers:",
            "First, Hyper-Realistic AI Presenters: Ultra-realistic human avatars with natural facial micro-expressions, breathing cadences, natural eye contact, and native studio voice synthesis in any accent or language.",
            "Second, Dynamic 3D Product Motion: Seamless screen captures, 3D smartphone frame tilts, UI zooms, and product renders that show your actual software or hardware solving the problem.",
            "Third, Social-Native Post-Production: High-retention editing techniques including kinetic auto-captions with emoji accents, sound effects (whooshes, pops, ding notifications), and split-screen reactions optimized for 9:16 mobile feeds.",
          ],
        },
        {
          id: "cost-roi-comparison",
          heading: "Direct Cost & ROI Comparison: Traditional UGC vs. AI UGC",
          body: [
            "Let's look at the financial and operational reality of producing 4 high-converting social video ads for your marketing campaign:",
          ],
          table: {
            headers: ["Feature / Metric", "Traditional UGC Agency", "Freelance Creator", "EXPLAINERACE AI UGC"],
            rows: [
              ["Average Cost (Batch of 4 Ads)", "$2,500 – $6,000", "$800 – $1,500", "$800 – $1,200 ($200–$300/ad)"],
              ["Turnaround Time", "3 to 5 Weeks", "2 to 3 Weeks", "48 to 72 Hours"],
              ["Script Accuracy for Tech/SaaS", "Low (Frequent errors)", "Medium (Requires coaching)", "100% Exact & Technical"],
              ["Ad Whitelisting Rights", "Often extra 30%–50% fee", "Extra licensing fee", "100% Full Commercial Included"],
              ["Multilingual Variations", "Extremely expensive", "Near impossible to coordinate", "Instant Global Adaptation"],
              ["Revisions & Adjustments", "Painful reshoots", "Hourly chargebacks", "2 Fast Revisions Included"],
            ],
          },
        },
        {
          id: "3-second-hook-framework",
          heading: "The 3-Second Hook Framework: How to Make AI Ads Convert",
          body: [
            "The first 3 seconds of a social video ad determine over 80% of its success on Meta (Reels/IG/FB), TikTok, and YouTube Shorts. When structuring AI UGC ads, we engineer three distinct opening hook variations for every campaign. Our guide to [AI UGC ad hooks for the first 3 seconds](/blog/ai-ugc-ad-hooks-first-3-seconds) breaks down the hook types that work and how to test them before scaling spend.",
          ],
          listItems: [
            "1. The Negative Pattern Interrupt: 'Stop wasting 4 hours a week doing [Painful Manual Task] in messy spreadsheets.' This immediately hooks viewers who suffer from the exact friction point your software solves.",
            "2. The 'Secret Tool' Reveal: 'I found an AI tool that literally handles my entire [Core Workflow] while I sleep. Let me show you how it works.' This taps into curiosity and natural UGC voyeurism.",
            "3. The Side-by-Side Competitor Contrast: 'The old way of doing [Task] took 7 complex steps. Watch what happens when I do it in [Your App] in just 10 seconds.' This delivers instant visual proof before the viewer can swipe away.",
          ],
        },
        {
          id: "how-to-get-started",
          heading: "How to Launch Your First AI UGC Ad Campaign with EXPLAINERACE",
          body: [
            "Getting started is simple and requires zero heavy lifting from your marketing team. All you need to provide is your website URL, product key points, and your target audience.",
            "We handle the script copywriting, AI presenter selection, UI motion capture, social kinetic captions, and sound design. In 48 to 72 hours, you receive ready-to-run 9:16 vertical and 16:9 master files with 100% commercial usage rights.",
            "Rates are straightforward: $200 to $300 per short ad video, with special package discounts available for multi-ad creative test batches.",
            "Learn more about our dedicated [AI UGC & Product Ad Service](/services/ai-ugc-ads), review our [Pricing & Rates](/pricing), or see the [Nexus AI Product Promo](/work/nexus-ai-promo) to see dynamic software motion in action.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do Meta and TikTok allow AI UGC video ads?",
          a: "Yes! Meta, TikTok, and YouTube fully allow AI-generated video ads as long as the claims comply with standard advertising policies. In fact, major DTC and B2B SaaS brands spend hundreds of thousands of dollars per month on AI UGC ad creative because of its high engagement rates.",
        },
        {
          q: "Will viewers be able to tell it is an AI creator?",
          a: "2026 AI generative presenter models feature realistic lip-syncing, natural micro-gestures, ambient head motion, and authentic conversational cadence. When paired with high-energy dynamic editing, real UI b-roll, and kinetic subtitles, viewers engage with the content just like a native social creator.",
        },
        {
          q: "What format do I receive my video ads in?",
          a: "You receive high-resolution 1080x1920 (9:16 vertical) MP4 files optimized for TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts, along with optional 16:9 widescreen or 1:1 square crops upon request.",
        },
        {
          q: "Can I get a discount for a batch of multiple AI ad variations?",
          a: "Yes! We offer bundled discounts for creative testing batches (such as 3x, 5x, or 10x hook variations). Simply reach out on WhatsApp (+92 313 9110721) or email ali@explainerace.com for custom volume rates.",
        },
      ],
    },
  },
  {
    slug: "screencast-tutorial-vs-saas-walkthrough-guide",
    title: "Screencast vs SaaS Walkthrough vs Motion Explainer: Which to Choose?",
    headline: "A practical decision framework for software teams choosing between $195 screencasts, $349 walkthroughs, and $1,200 motion explainers.",
    excerpt:
      "Should you build a simple screencast, a fancy SaaS walkthrough with 3D zooms, or a full custom UI motion explainer? Compare pricing, production timelines, conversion goals, and viewer retention across all three formats.",
    metaDescription:
      "Screencast ($195/60s) vs walkthrough ($349/60s) vs custom UI motion explainer ($1,200–$1,800)? Compare cost, timeline, and conversion goals.",
    publishedAt: "2026-09-29",
    updatedAt: "2026-12-13",
    readingTime: "7 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/0QOVOmNEFME/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Screencast Tutorials",
      "SaaS Walkthroughs",
      "UI Motion Graphics",
      "Product Demo Cost",
      "Software Onboarding",
      "Video Strategy",
    ],
    content: {
      intro: [
        "One of the most expensive mistakes SaaS founders and product marketers make is ordering the wrong type of video for the job.",
        "We regularly see seed-stage startups burn $10,000 on a cartoon motion graphics video that looks cute but never shows the real product—leaving homepage visitors wondering what the software actually does. On the flip side, we see enterprise SaaS platforms post dry, 15-minute raw Zoom recordings on their landing pages that put potential buyers to sleep within 20 seconds.",
        "Every video format has a specific psychological purpose, placement, and cost profile. Most launches start with a campaign package from $449, which bundles the walkthrough with social edits for every screen. In this guide, we break down the three primary single-video formats—Simple Screencast Tutorials ($195/60s), Fancy SaaS Walkthroughs ($349/60s), and Custom UI Motion Explainers ($1,200–$1,800)—so you can allocate your budget for maximum ROI.",
      ],
      summaryBox: {
        headline: "The Quick Decision Framework",
        points: [
          "Format 1: Simple Screencast ($195 / 60s) -> Best for Help Centers, Knowledge Bases, SOPs, and Feature Updates where fast execution and pure clarity are king.",
          "Format 2: Fancy SaaS Walkthrough ($349 / 60s) -> The sweet spot for Homepage Heroes, Activation Flows, and Inbound Demos with 3D zooms, cursor smoothing, and spotlight framing.",
          "Format 3: Custom UI Motion Explainer ($1,200 – $1,800) -> Best for Major Launches, Venture Pitch Decks, and Product Hunt #1 campaigns requiring bespoke vector animation and high-end visual storytelling.",
        ],
      },
      sections: [
        {
          id: "format-1-simple-screencast",
          heading: "Format 1: Simple Screencast Tutorials ($195 / 60s)",
          body: [
            "What it is: A clean, distraction-free screen recording tutorial with native 1080p or 4K capture, synchronized studio voiceover, and essential focal zooms on key inputs. It intentionally omits fancy motion graphics, 3D camera sweeps, and elaborate sound effects.",
            "Primary Goal: Education, support ticket reduction, and immediate user comprehension.",
            "Why it works: When an existing customer searches your knowledge base for 'How to connect Stripe webhooks' or 'How to configure custom permissions,' they do not want to watch a 30-second cinematic intro with dramatic music. They want clear, rapid, step-by-step guidance.",
            "At $195 per 60 seconds, this format is highly cost-effective for building out 10-to-20 video academy libraries without breaking your budget.",
          ],
          callout: {
            type: "tip",
            title: "Support Ticket Savings",
            text: "Replacing text-only help articles with concise 60-to-90-second simple screencasts reduces customer support ticket volume by up to 43% for technical workflows.",
          },
        },
        {
          id: "format-2-fancy-saas-walkthrough",
          heading: "Format 2: Fancy SaaS Walkthroughs ($349 / 60s)",
          body: [
            "What it is: The premier commercial format for software companies. A fancy SaaS walkthrough takes real screen recordings of your product and transforms them into an engaging visual story using dynamic 3D focal zooms, bezier-curved cursor smoothing, click ripple accents, sleek UI framing, and custom sound design.",
            "Primary Goal: Conversion, trial signup activation, and reducing bounce rates on marketing pages.",
            "Why it works: Modern software interfaces are dense. If you show a full 1440p dashboard on a small laptop screen or smartphone, small buttons and navigation menus become unreadable. A fancy walkthrough dynamically zooms in 150%–200% onto the specific action being discussed, keeping the viewer's eyes glued to the value moment.",
            "At $349 per 60 seconds, this is the highest-ROI investment for SaaS landing pages, onboarding welcome tours, and investor decks.",
          ],
        },
        {
          id: "format-3-custom-ui-motion",
          heading: "Format 3: Custom UI Motion Graphics Explainers ($1,200 – $1,800)",
          body: [
            "What it is: A high-production bespoke video that reconstructs your software interface in vector 2D/3D motion graphics. It allows you to visualize abstract architecture, interconnected cloud systems, data pipelines, and future product states that cannot be captured in a simple screen recording.",
            "Primary Goal: Brand authority, enterprise repositioning, venture capital fundraising, and viral launch announcements (Product Hunt, Twitter/X, TechCrunch).",
            "Why it works: For revolutionary products or enterprise platforms that solve complex invisible problems (like database latency, compliance automation, or AI model evaluation), showing a real dashboard doesn't always convey the full technological breakthrough. Custom UI motion graphics simplify complex ideas into elegant, kinetic visual metaphors.",
          ],
        },
        {
          id: "comparison-matrix",
          heading: "The Complete Comparison Matrix: Which Should You Pick?",
          body: [
            "Here is the side-by-side comparison to help you choose the ideal format for your current product milestone:",
          ],
          table: {
            headers: ["Feature / Metric", "Simple Screencast ($195/60s)", "Fancy SaaS Walkthrough ($349/60s)", "Custom UI Motion ($1,200–$1,800)"],
            rows: [
              ["Price Range", "$195 / 60 seconds", "$349 / 60 seconds", "$1,200 – $1,800 (Project Scope)"],
              ["Turnaround Time", "24 – 48 Hours", "48 – 72 Hours", "5 – 8 Days"],
              ["Animation Style", "Clean native capture, no fancy motion", "Dynamic 3D zooms, cursor smoothing, UI framing", "Custom 2D/3D vector UI recreation & motion"],
              ["Best Placement", "Help docs, onboarding SOPs, support center", "Homepage hero, pricing page, feature tours", "Product Hunt launch, VC pitch deck, keynotes"],
              ["Voiceover & Audio", "Studio narration & subtle background", "Studio voiceover & tailored sound design mix", "Premium voice talent & bespoke sonic branding"],
              ["Bulk Discount?", "Yes (Inbox for volume rates)", "Yes (Multi-minute bundle rates)", "Milestone-based pricing"],
            ],
          },
        },
        {
          id: "the-full-funnel-strategy",
          heading: "The Full-Funnel Strategy: How Smart Software Teams Combine Formats",
          body: [
            "High-growth software companies rarely rely on a single video. Instead, they structure a tiered video asset funnel:",
            "1. Top of Funnel (Awareness & Ads): AI UGC & Short Product Ads ($200–$300) running on TikTok, Meta Reels, and Shorts to drive cold traffic.",
            "2. Middle of Funnel (Evaluation & Signup): A 90-second Fancy SaaS Walkthrough ($349/60s) sitting proudly on the homepage hero section to convert visitors into trial users.",
            "3. Bottom of Funnel (Retention & Support): A series of Simple Screencast Tutorials ($195/60s) embedded directly inside the app's onboarding checklist and knowledge base to eliminate churn. Our [SaaS Onboarding Videos: 9 Best Practices](/blog/saas-onboarding-video-best-practices) guide shows how to plan that set.",
            "At EXPLAINERACE, we produce all three tiers under one roof, ensuring consistent visual branding, audio standards, and messaging across your entire growth funnel.",
            "Compare the formats in detail: see our [Screencast Video Production Service](/services/screencast-tutorials), our [SaaS Walkthrough Video Service](/services/saas-walkthrough-video), and our [Complete Rates & Packages](/pricing). You can also watch our [Bybit Platform Tutorial](/work/bybit-guide) and [Green Medicine SaaS Tour](/work/green-medicine).",
          ],
        },
      ],
      faqs: [
        {
          q: "Can I start with a simple screencast and upgrade it later?",
          a: "Yes! Many startups begin with a focused $195 screencast to document their initial MVP, then upgrade to a fancy $349/60s walkthrough with custom zooms and branding as their product UI matures — or start with a campaign package from $449 that bundles the walkthrough with social edits.",
        },
        {
          q: "What do I need to supply for a $195 simple screencast vs $349 fancy walkthrough?",
          a: "For both formats, you only need to provide access to a demo/test environment of your software and a bulleted list of features or workflows you want shown. If you don't have a finished script, we can outline or polish one for you.",
        },
        {
          q: "Are bulk discounts available if I order multiple screencasts at once?",
          a: "Yes! If you are building out a complete help academy or need 5+ screencast videos, message us directly on WhatsApp (+92 313 9110721) or email ali@explainerace.com for custom batch pricing.",
        },
        {
          q: "Who does the voiceover for these videos?",
          a: "All projects include professional studio-grade voiceover narration. We match tone, pacing, and accent (US, UK, or global neutral) to align perfectly with your brand identity.",
        },
      ],
    },
  },
  {
    slug: "saas-motion-graphics-guide-2026",
    title: "SaaS Motion Graphics Guide 2026: UI Animation That Sells",
    headline: "How custom 2D/3D UI motion graphics, kinetic feature reveals, and dynamic device framing drive 40%+ higher conversion on SaaS landing pages.",
    excerpt:
      "Planning a SaaS launch or homepage redesign? Discover why leading software platforms are replacing plain screen recordings with vector UI motion graphics, how to structure a 60-second explainer, and what agency-grade motion design costs in 2026 ($1,200–$1,800).",
    metaDescription:
      "Learn how SaaS companies use custom 2D/3D UI motion graphics explainers to boost landing page conversions. Compare costs ($1,200–$1,800), production steps, and real examples.",
    publishedAt: "2026-10-06",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/jzb-LpUo2i8/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "SaaS Motion Graphics",
      "UI Animation",
      "Product Hunt Launch",
      "SaaS Explainer Video",
      "Framer UI",
      "Video Conversion",
    ],
    content: {
      intro: [
        "When prospective users land on your software's homepage, you have less than 5 seconds before they judge whether your platform looks modern, enterprise-ready, and worth their company's budget.",
        "In 2026, the visual standard for SaaS video has evolved dramatically. While raw screen recordings remain essential for support academies and knowledge bases, high-growth software leaders like Linear, Framer, Raycast, and Supabase rely on custom 2D/3D UI motion graphics to introduce their core value proposition.",
        "Custom UI motion design allows you to strip away browser chrome, eliminate staging environment quirks, animate fluid cursor paths, and choreograph interface micro-interactions that feel snappy, elegant, and impossible to ignore.",
      ],
      summaryBox: {
        headline: "Why Top SaaS Teams Invest in UI Motion Graphics",
        points: [
          "Conversion Uplift: Software landing pages featuring fluid UI motion explainers report up to 41% higher trial and demo booking conversion rates.",
          "Zero Interface Clutter: Eliminate ugly scrollbars, browser address bars, and mock data errors by animating idealized vector components.",
          "Transparent Production Rates: Agency-grade 2D/3D UI motion explainers cost $1,200 to $1,800 at EXPLAINERACE with 5 to 8-day turnaround, compared to $12,000–$25,000 at legacy animation agencies.",
          "Multi-Channel ROI: Easily repurpose a 60-second master into 9:16 mobile ads for TikTok/Meta, looping hero video backgrounds, and Product Hunt feature snippets.",
        ],
      },
      sections: [
        {
          id: "the-evolution-of-saas-video",
          heading: "The Evolution of SaaS Video: From Flat Screencasts to Fluid UI Motion",
          body: [
            "For years, software explainers fell into one of two extremes: either generic 2D cartoon characters talking about 'efficiency' without ever showing the product, or dry 10-minute screencasts recorded over Zoom.",
            "Modern buyers hate cartoons because they want to verify how the tool actually works. But raw screencasts can feel static and uninspiring for a major homepage redesign or venture-backed launch.",
            "UI Motion Graphics bridge this gap perfectly. By taking real components from your design system (Figma files, Tailwind interfaces, or web views) and reconstructing them into animated vector layers, we can illustrate complex workflows with cinematic elegance.",
          ],
          callout: {
            type: "stat",
            title: "Dwell Time & Engagement Metric",
            text: "Visitors spend an average of 2.6x longer on SaaS homepages that feature a polished UI motion explainer video above the fold compared to pages with static screenshots.",
          },
        },
        {
          id: "the-4-pillars-of-ui-motion",
          heading: "The 4 Core Elements of a World-Class SaaS Motion Explainer",
          body: [
            "Creating a motion graphics explainer that commands attention requires more than moving boxes around. High-converting software videos rely on four essential production pillars:",
          ],
          listItems: [
            "1. Vector UI Component Reconstruction: We deconstruct your cards, navigation sidebars, charts, and buttons into vector assets, allowing infinite focal scaling without pixelation on 4K Retina screens.",
            "2. Isometric 3D Perspectives & Device Tilts: By tilting browser viewports and smartphone mockups in 3D space, flat dashboards gain dramatic depth and tactile weight.",
            "3. Synchronized Kinetic Typography: Bold headline callouts appear in rhythm with narration, ensuring users absorb key value propositions even if their audio is muted.",
            "4. Tactile Sound Design (SFX): Subtle audio transients—including mechanical clicks, digital swooshes, chime notifications, and card snap sounds—make software feel satisfying and real.",
          ],
        },
        {
          id: "cost-and-timeline-comparison",
          heading: "SaaS Motion Graphics Pricing Breakdown (2026 Industry Reality)",
          body: [
            "Traditional animation agencies charge staggering premiums because of massive team overheads (account executives, creative directors, storyboard artists, and multi-tier animators).",
            "Here is how production costs, delivery timelines, and workflows compare across the industry:",
          ],
          table: {
            headers: ["Production Model", "Average Cost (60s–90s)", "Turnaround Time", "Workflow & Directness"],
            rows: [
              [
                "Legacy Creative Agency",
                "$10,000 – $25,000+",
                "6 to 10 Weeks",
                "Layered account managers, slow revision cycles, rigid contracts",
              ],
              [
                "Marketplace Generalist",
                "$200 – $500",
                "1 to 2 Weeks",
                "Generic After Effects templates, poor software understanding",
              ],
              [
                "EXPLAINERACE UI Motion",
                "$1,200 – $1,800",
                "5 to 8 Days",
                "Direct founder collaboration, bespoke vector animation, full IP rights",
              ],
            ],
          },
        },
        {
          id: "case-studies-new-work",
          heading: "Case Study Deconstruction: Framer, Nexus AI, and Cloud Motion Explainers",
          body: [
            "In our newest portfolio releases, you can see these motion design techniques in action across three distinct software archetypes:",
            "• Framer SaaS Motion Graphics Explainer (0:51): Demonstrates modern web template features, interactive pricing cards, and fluid card hover reveals in a snappy, design-centric arc.",
            "• Nexus AI Platform Promo (0:45): Illustrates abstract machine learning workflows, automated pipeline triggers, and neural outputs with glowing cyan vectors and dark obsidian aesthetics.",
            "• SaaS Cloud Platform Explainer (0:44): Showcases multi-app data sync, automated notifications, and enterprise team collaboration in an agile, high-conversion commercial format.",
            "Each of these projects is engineered to drive immediate trial signups and boost social engagement on platforms like Product Hunt, Twitter/X, and LinkedIn.",
          ],
        },
        {
          id: "how-to-commission-your-video",
          heading: "How to Commission a SaaS Motion Explainer with EXPLAINERACE",
          body: [
            "Getting your motion explainer produced is simple and transparent. We work with you across four streamlined milestones:",
            "1. Concept & Script Outline: We outline your narrative arc, identifying the 3 to 4 core moments that prove your software's superiority.",
            "2. Visual Styleframes & Storyboard: We construct key vector scenes to establish the exact color palette, typography, and 3D device framing.",
            "3. Animation & Choreography: We animate all components, camera moves, and kinetic typography in 4K 60FPS.",
            "4. Audio Design & Final Master: Studio voiceover narration is paired with bespoke sound effects and mixed to broadcast standards.",
            "Transparent pricing ranges from $1,200 to $1,800 per project. Reach out via WhatsApp (+92 313 9110721) or email ali@explainerace.com to discuss your upcoming launch.",
            "Explore our full [SaaS Walkthrough Video Service](/services/saas-walkthrough-video), view all tiers on our [Pricing Page](/pricing), or inspect the [Framer SaaS Case Study](/work/framer-saas-explainer) and [Spec SaaS Explainer](/work/spec-saas-explainer).",
          ],
        },
      ],
      faqs: [
        {
          q: "How much does a custom SaaS motion graphics explainer cost?",
          a: "At EXPLAINERACE, custom UI motion explainers range between $1,200 and $1,800 depending on total duration (typically 45 to 90 seconds), UI complexity, and sound design requirements. All projects include full commercial rights and milestone revision stages.",
        },
        {
          q: "Do I need to supply Figma design files for my software?",
          a: "Figma files are helpful for extracting vector icons and typography styles, but they are not required. We can reconstruct your user interface directly from live web URLs, app test accounts, or high-res screenshots.",
        },
        {
          q: "Can I use the video as a looping hero background on my landing page?",
          a: "Yes! In addition to standard 16:9 master MP4s with audio, we can export lightweight, seamless looping video files without sound specifically optimized for web hero sections and CSS background containers.",
        },
        {
          q: "How long does production typically take?",
          a: "Most custom SaaS motion explainers are delivered within 5 to 8 business days, including script review, storyboard approval, and final audio mastering.",
        },
      ],
    },
  },
{
    slug: "product-demo-video-vs-explainer-video",
    title: "Product Demo vs Explainer Video: Which Does Your SaaS Need?",
    headline: "A plain-English comparison for SaaS and app teams deciding where to invest their video budget.",
    excerpt:
      "Product demos show the real software; explainer videos teach a concept, often with animation. Learn the differences in purpose, cost, and placement, and how to choose the right one.",
    metaDescription:
      "Product demo video vs explainer video: compare purpose, format, funnel stage, and cost for SaaS and apps, plus a simple framework for choosing the right video for your goal.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-13",
    readingTime: "6 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/ruSnnvafJdc/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: ["Product Demo Video", "Explainer Video", "SaaS Video Strategy", "Video Marketing", "App Demo"],
    content: {
      intro: [
        "People use 'demo video' and 'explainer video' interchangeably, but they do different jobs. Ordering the wrong one is a common and expensive mismatch: a stylish animation that never shows the product, or a raw screen recording used where a story was needed.",
        "This guide defines both formats, compares them side by side, and gives you a simple way to choose.",
      ],
      summaryBox: {
        headline: "The Short Answer",
        points: [
          "Product demo video: shows the real interface performing real workflows. Best when viewers need to see how the software works.",
          "Explainer video: explains a concept, problem, or idea, often with animation. Best when the idea needs to land before the product makes sense.",
          "Many teams use both: an explainer to frame the problem, a demo to prove the solution.",
        ],
      },
      sections: [
        {
          id: "what-is-a-demo-video",
          heading: "What Is a Product Demo Video?",
          body: [
            "A product demo video shows your actual software in use. The viewer watches real screens, real clicks, and real results, often with zooms, cursor guidance, and voiceover that explain each step. It answers the question: how does this work?",
            "Demos suit homepage walkthroughs, sales follow-ups, feature launches, and onboarding. See our [SaaS Walkthrough Video Service](/services/saas-walkthrough-video) and [App Demo Video Service](/services/app-demo-video). For mobile apps, our [App Store Preview Video Guide](/blog/app-store-preview-video-guide) covers what to put in the 30-second store preview.",
          ],
        },
        {
          id: "what-is-an-explainer-video",
          heading: "What Is an Explainer Video?",
          body: [
            "An explainer video makes an idea or problem easy to grasp, frequently using animation, motion graphics, and storytelling. It answers the question: why does this matter?",
            "Explainers suit launches, investor and pitch contexts, category-creating products, and abstract offerings where the product UI alone would not communicate the value. For the full definition, the six types, ideal length and 2026 costs, see our [What Is an Explainer Video? guide](/blog/what-is-an-explainer-video).",
          ],
          video: {
            videoId: "jzb-LpUo2i8",
            title: "Framer SaaS Motion Graphics Explainer",
            subtitle: "An example of a motion graphics explainer:",
            category: "Motion Explainer",
            duration: "0:51",
            projectId: "framer-saas-explainer",
          },
        },
        {
          id: "side-by-side",
          heading: "Demo vs. Explainer: Side-by-Side Comparison",
          body: ["Use this table as a quick reference."],
          table: {
            headers: ["Factor", "Product demo", "Explainer"],
            rows: [
              ["Main question answered", "How does it work?", "Why does it matter?"],
              ["Visual style", "Real interface, zooms, cursor guidance", "Animation, motion graphics, storytelling"],
              ["Best funnel stage", "Evaluation, onboarding, sales follow-up", "Awareness, launch, pitch"],
              ["Typical cost at EXPLAINERACE", "Campaigns from $449; single videos $195-$349 per 60 seconds", "Custom UI motion from $1,200-$1,800"],
              ["Ideal for", "Concrete software and workflows", "Abstract ideas and brand stories"],
            ],
          },
        },
        {
          id: "how-to-choose",
          heading: "How to Choose",
          body: ["Ask three questions:"],
          listItems: [
            "Do viewers need to see the product to trust it? Choose a demo.",
            "Does the idea need explaining before the product makes sense? Choose an explainer.",
            "Is this for existing users learning a task? Choose a simple screencast tutorial.",
          ],
        },
        {
          id: "using-both",
          heading: "Using Both in One Funnel",
          body: [
            "A common pattern is a short explainer or ad at the top of the funnel, a demo walkthrough on the homepage, and screencast tutorials inside the product. For a deeper comparison of the three formats and their pricing, read our [decision framework guide](/blog/screencast-tutorial-vs-saas-walkthrough-guide) and review [current pricing](/pricing).",
          ],
          callout: {
            type: "tip",
            title: "Start with the format closest to the sale",
            text: "If budget is limited, start with the single video nearest the decision: usually a homepage demo or walkthrough. Add the rest as you see results.",
          },
        },
      ],
      faqs: [
        {
          q: "Is a product demo video the same as an explainer video?",
          a: "No. A product demo shows the real software in use, while an explainer explains an idea or problem, often with animation. Many teams use both at different funnel stages.",
        },
        {
          q: "Which converts better, a demo or an explainer?",
          a: "It depends on the audience and offer. Demos tend to help viewers evaluate a concrete product; explainers help when the concept needs framing first. Test against your own funnel rather than relying on generic claims.",
        },
        {
          q: "How much does each format cost?",
          a: "At EXPLAINERACE, campaign packages start at $449. Single videos: screencast tutorials from $195 per 60 seconds, SaaS walkthroughs from $349 per 60 seconds, and custom UI motion explainers from $1,200 to $1,800. See the pricing page for details.",
        },
        {
          q: "Can I get both from one provider?",
          a: "Yes. We produce screencasts, walkthroughs, AI UGC ads, and custom UI motion explainers, so your branding and audio stay consistent. Contact ali@explainerace.com to get started.",
        },
      ],
    },
  },
{
    "slug": "screencast-vs-animated-explainer-help-center",
    "title": "Screencast vs Animated Explainer: What to Use in Your Help Center",
    "headline": "Match the video format to the question your customer is asking.",
    "excerpt": "Help center videos answer 'how do I do this?'. Marketing videos answer 'why should I care?'. Here is how to choose between a screencast and an animated explainer for each.",
    "metaDescription": "Screencast or animated explainer for your help center? Compare format, cost, maintenance and when each one works best for SaaS support content.",
    "publishedAt": "2026-11-05",
    "updatedAt": "2026-11-05",
    "readingTime": "5 min read",
    "category": "Strategy",
    "featuredImage": "https://img.youtube.com/vi/fO7m1m7hpNA/maxresdefault.jpg",
    "author": {
      "name": "Ali",
      "role": "Software Video Specialist & Founder of EXPLAINERACE",
      "avatar": "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg"
    },
    "tags": [
      "Help Center Video",
      "Screencast",
      "Animated Explainer",
      "Customer Support"
    ],
    "content": {
      "intro": [
        "Support videos have a different job from marketing videos. A customer who opens your help center already owns the product and has a specific task. They want the steps, not a story.",
        "That one difference decides the format. Screencasts show the real interface step by step. Animated explainers simplify an idea or a concept. Most help centers need both, in different places."
      ],
      "summaryBox": {
        "headline": "Rule of thumb",
        "points": [
          "Task questions ('How do I invite a teammate?') get a screencast",
          "Concept questions ('How do permissions work?') get an animated explainer",
          "Anything that changes often should be a screencast you can re-record cheaply",
          "Concepts that stay stable are worth the higher cost of animation"
        ]
      },
      "sections": [
        {
          "id": "comparison",
          "heading": "Side-by-side comparison",
          "body": [
            "Here is how the two formats compare for support content:"
          ],
          "table": {
            "headers": [
              "Factor",
              "Screencast tutorial",
              "Animated explainer"
            ],
            "rows": [
              [
                "Best question type",
                "How do I do X?",
                "What is X and why does it work this way?"
              ],
              [
                "Shows",
                "Your real interface",
                "Simplified or abstract visuals"
              ],
              [
                "Update effort",
                "Re-record or patch the changed steps",
                "Often a re-edit of illustrations and timing"
              ],
              [
                "Typical length",
                "1 to 4 minutes",
                "60 to 120 seconds"
              ],
              [
                "Risk",
                "Gets stale after a UI change",
                "Can feel disconnected from the real product"
              ]
            ]
          }
        },
        {
          "id": "screencast-wins",
          "heading": "When a screencast wins",
          "body": [
            "Use a screencast whenever the customer has to find a button. Seeing the real interface removes the translation step between a diagram and the screen in front of them.",
            "Add zooms on the controls that matter, a smooth cursor and short captions so the video still works muted. Keep each video to one task so it can be linked directly from an article."
          ],
          "listItems": [
            "Setup and onboarding steps",
            "Integration walkthroughs",
            "Account, billing and permission tasks",
            "Anything referenced repeatedly by support agents"
          ]
        },
        {
          "id": "explainer-wins",
          "heading": "When an animated explainer wins",
          "body": [
            "Use an explainer for ideas that are hard to show on a screen: how data flows between systems, what a security model protects, or why a workflow is built the way it is.",
            "Because the visuals are not tied to your interface, an explainer ages better across redesigns, which can justify the extra production cost for stable concepts."
          ]
        },
        {
          "id": "reference",
          "heading": "A screencast done well",
          "body": [
            "This screencast production showcase demonstrates the techniques mentioned above: focused zooms, a calm cursor and clear pacing."
          ],
          "video": {
            "videoId": "fO7m1m7hpNA",
            "title": "Screencast Production Showcase",
            "subtitle": "See the focal zooms and cursor work that make tutorials easy to follow:",
            "category": "Screencast Tutorial",
            "projectId": "screencast-production-showcase"
          }
        },
        {
          "id": "next",
          "heading": "Where to go from here",
          "body": [
            "Our [screencast tutorial service](/services/screencast-tutorials) is built for help centers and SOPs, starting from the rates on the [pricing page](/pricing). For a broader comparison including motion graphics, see [Screencast Tutorials vs SaaS Walkthroughs vs Motion Explainers](/blog/screencast-tutorial-vs-saas-walkthrough-guide)."
          ]
        }
      ],
      "faqs": [
        {
          "q": "Should help center videos have voiceover?",
          "a": "Voiceover helps, but always add captions. Many people watch support videos without sound."
        },
        {
          "q": "How long should a help center video be?",
          "a": "Aim for one task per video, usually one to four minutes. Split longer processes into a series."
        },
        {
          "q": "Can I reuse marketing videos in the help center?",
          "a": "Sometimes for concepts, rarely for tasks. Customers need the exact steps, which marketing cuts usually skip."
        },
        {
          "q": "How often will I need to update screencasts?",
          "a": "Whenever the interface of the recorded steps changes. Keep the recording project files so a single step can be re-recorded."
        }
      ]
    }
  },
{
    slug: "saas-animated-explainer-video-guide",
    title: "SaaS Animated Explainer Video: The Complete Guide for Software Teams",
    headline: "What a SaaS animated explainer is, how it is made, what it costs, and where it earns its keep.",
    excerpt:
      "Animated explainer videos turn a complex SaaS product into a 60-second story anyone can follow. This guide covers the format, the production process, realistic timelines and costs, and the placements that actually convert.",
    metaDescription:
      "SaaS animated explainer videos explained: what they are, how they are produced, how long they take, what they cost, and where to place them for maximum conversion.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-13",
    readingTime: "7 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/fQ7YXzamRvQ/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "SaaS Animated Explainer",
      "Explainer Video Production",
      "SaaS Marketing",
      "Motion Graphics",
      "Product Video",
    ],
    content: {
      intro: [
        "Most SaaS homepages lose visitors in the first ten seconds. The product is powerful, the feature list is long, and the visitor still cannot answer one simple question: what does this do for me? A SaaS animated explainer video exists to answer that question in about a minute.",
        "Unlike a screencast, which records the real interface, an animated explainer rebuilds your product's story with custom graphics, characters, and motion. It can show workflows that do not exist yet, simplify a dense dashboard into three clean scenes, and give your brand a voice that screenshots never will.",
        "This guide walks through what a SaaS animated explainer video is, how one is produced step by step, what it should cost and how long it takes, and where to place it so it actually moves signups, demos, and upgrades. If you need the basics first, our [What Is an Explainer Video? guide](/blog/what-is-an-explainer-video) covers the definition, the six types, and ideal length.",
      ],
      summaryBox: {
        headline: "Quick Summary: SaaS Animated Explainer Videos",
        points: [
          "Format: 45–90 seconds of custom animation that explains the problem, the product, and the payoff",
          "Best for: homepages, landing pages, product launches, and paid ads where the real UI is too complex to open with",
          "Process: script, storyboard, voiceover, animation, sound design — with approval points at each stage",
          "Timeline: typically 5–10 business days with a specialist; 4–8 weeks with a traditional agency",
          "Cost: agencies charge $5,000–$25,000+; specialized solo creators typically charge $200–$800",
        ],
      },
      sections: [
        {
          id: "what-is-it",
          heading: "What Is a SaaS Animated Explainer Video?",
          body: [
            "A SaaS animated explainer video is a short animated film that explains what a software product does, who it is for, and why it matters. It follows a simple story arc: a relatable problem, the product as the solution, two or three proof moments, and a clear call to action.",
            "The animation can be fully custom — characters, scenes, and a stylized version of your interface drawn from scratch — or it can blend animated elements with simplified UI mockups. What defines the format is that nothing is screen-recorded: every frame is designed, which means every frame can be simplified until the message is obvious.",
            "That control is the whole point. A real dashboard has forty buttons; an animated explainer shows the three that matter for the story being told.",
          ],
        },
        {
          id: "why-animation",
          heading: "Why SaaS Teams Choose Animation Over Other Formats",
          body: [
            "Animation solves four problems that other formats struggle with. First, complexity: abstract products like APIs, automations, and analytics have no physical form, so animation gives them one. Second, timing: you can launch the video before the feature ships, because nothing needs to be recorded. Third, longevity: a UI redesign does not force a reshoot when the video uses a stylized interface instead of pixel-perfect screens. Fourth, tone: characters and motion carry emotion in a way a cursor moving across a dashboard rarely does.",
            "Screencasts and walkthroughs still win when the viewer needs to learn exact steps — tutorials, onboarding sequences, and help-center content. Many SaaS teams use both: an animated explainer at the top of the funnel to create understanding and desire, and screencast walkthroughs deeper in the product to teach.",
          ],
          listItems: [
            "Choose animation when the goal is understanding and persuasion in under 90 seconds",
            "Choose a screencast when the goal is teaching exact clicks and workflows",
            "Choose a hybrid when the story needs emotion but the product needs to be seen",
          ],
        },
        {
          id: "process",
          heading: "How a SaaS Animated Explainer Is Produced",
          body: [
            "Every quality explainer follows the same five stages, and skipping any of them shows in the final video. The script comes first: 130 to 150 spoken words per minute, written around one problem and one promise. Next, the storyboard maps every sentence to a scene so you approve the visuals before a single frame is animated.",
            "Voiceover is recorded once the script is locked — a professional voice actor for most marketing videos, since the voice carries the brand. Animation is the longest stage: characters, transitions, and UI moments are built and timed to the voice track. Finally, sound design and music are mixed under the voice, captions are added, and the video is exported in the formats each placement needs.",
          ],
          listItems: [
            "Script and concept — message, hook, and call to action",
            "Storyboard — scene-by-scene visual approval before animation",
            "Voiceover — professional recording matched to brand tone",
            "Animation — characters, motion graphics, and UI scenes",
            "Sound and delivery — music, effects, captions, and export formats",
          ],
          callout: {
            type: "tip",
            title: "Approve the storyboard, not the animation",
            text: "Changes at the storyboard stage cost minutes. The same changes after animation cost days. A good producer will never start animating before you sign off on the storyboard.",
          },
        },
        {
          id: "cost-timeline",
          heading: "What It Costs and How Long It Takes",
          body: [
            "Pricing depends on who you hire more than on the video itself. Traditional creative agencies charge $5,000 to $25,000 or more, with timelines of four to eight weeks, because you are paying for account managers and layers of review. Marketplace generalists charge far less but usually work from templates and rarely understand SaaS products deeply.",
            "Specialized solo creators who focus only on software video typically charge $200 to $800 per explainer and deliver in 48 hours to 10 business days, depending on length and revision rounds. The honest cost drivers are the same everywhere: total length, how much custom illustration is needed, character animation versus pure motion graphics, and how many revision rounds you use.",
          ],
        },
        {
          id: "placement",
          heading: "Where to Place Your Explainer So It Converts",
          body: [
            "An explainer video only earns its cost when it sits where decisions happen. The homepage hero is the classic placement: it answers the what-is-this question before the visitor scrolls. Landing pages for paid campaigns come next, because the video repeats the ad's promise and lifts the page's conversion rate when the message matches.",
            "Inside the product, a short explainer at the top of an empty state or a new-feature announcement turns confusion into activation. And a trimmed 20 to 30 second cut works as a paid social ad, because the story arc is already built for short attention spans.",
          ],
          listItems: [
            "Homepage hero — first-impression explanation above the fold",
            "Campaign landing pages — message match with your ads",
            "Product empty states and feature launches — in-app activation",
            "Paid social cuts — 20–30 second edits of the main story",
          ],
        },
        {
          id: "mistakes",
          heading: "Mistakes That Weaken SaaS Explainer Videos",
          body: [
            "The most common mistake is explaining features instead of outcomes: nobody signs up for a dashboard, they sign up for the result the dashboard creates. The second is length creep — every added feature feels essential to the team and invisible to the viewer, so hold the line at one problem and one promise.",
            "The third is skipping captions. A large share of social and in-feed viewing happens muted, so burned-in captions or a caption file should ship with every export. Finally, treat the call to action as part of the script, not an end screen afterthought: the viewer should hear exactly what to do next while the story's payoff is still fresh.",
            "If you want this produced for you, our [Explainer Video Production Service](/services/explainer-video-production) covers script, storyboard, animation and voiceover, with current package and single-video rates on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "How long should a SaaS animated explainer video be?",
          a: "For homepages and landing pages, 45 to 90 seconds is the sweet spot — long enough to cover the problem, the product, and the payoff, short enough to hold attention. Paid social cuts should be 20 to 30 seconds.",
        },
        {
          q: "What is the difference between an animated explainer and a SaaS walkthrough?",
          a: "An animated explainer tells a simplified story about your product using custom graphics, aimed at prospects. A walkthrough records or recreates the real interface step by step, aimed at users who need to learn exact workflows.",
        },
        {
          q: "How much does a SaaS animated explainer video cost?",
          a: "Agencies typically charge $5,000–$25,000+, while specialized solo software video creators typically charge $200–$800 with much faster delivery. Length, custom illustration, and character animation are the main cost drivers.",
        },
        {
          q: "Can I update the video when my product changes?",
          a: "Yes — because the interface in an animated explainer is stylized rather than screen-recorded, scenes can be revised without reshooting everything. Keep your project files and script so updates stay cheap.",
        },
      ],
    },
  },
{
    slug: "animated-explainer-video-styles",
    title: "Animated Explainer Video Styles: 7 Styles Compared for SaaS and Apps",
    headline: "From 2D characters to kinetic typography — how to pick the animation style that fits your product and budget.",
    excerpt:
      "The style of your explainer video shapes how your product feels before a single feature is mentioned. Compare 7 animation styles used by SaaS and app teams, what each does best, and how to choose.",
    metaDescription:
      "Compare 7 animated explainer video styles for SaaS — character, motion graphics, screencast hybrid, whiteboard, 3D, isometric and cutout — with best uses.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-13",
    readingTime: "6 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/4E72rncOnBc/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Animated Explainer Video",
      "Explainer Video Styles",
      "2D Animation",
      "Motion Graphics",
      "SaaS Video",
    ],
    content: {
      intro: [
        "Two explainer videos can say the exact same words and leave completely different impressions. The difference is style: the visual language that tells a visitor, before the script even lands, whether your product is playful or enterprise-grade, simple or powerful.",
        "Choosing a style is not a matter of taste alone. Each style has production strengths, honest limitations, and a budget range it lives in. Picking the wrong one means paying for character animation when your story needed clean data motion — or getting flat typography when your brand needed a human face.",
        "This comparison covers the seven styles SaaS and app teams actually use, what each is best at, and a simple way to match a style to your goal. If you need the basics first — what an explainer is, the six types, how long it should run and what it costs — start with our [What Is an Explainer Video? guide](/blog/what-is-an-explainer-video).",
      ],
      summaryBox: {
        headline: "Quick Summary: The 7 Styles at a Glance",
        points: [
          "2D character animation — best storytelling and emotion; highest craft cost",
          "Motion graphics and kinetic type — best for data, features, and fast production",
          "Screencast + animation hybrid — best when the real product must be seen",
          "Whiteboard — best for teaching complex ideas on a budget",
          "3D product animation — best for premium, physical-feeling product stories",
        ],
      },
      sections: [
        {
          id: "character-animation",
          heading: "1. 2D Character Animation",
          body: [
            "The classic explainer style: a relatable character hits a problem, discovers your product, and ends in a better place. Characters give viewers someone to identify with, which makes this the strongest style for emotional stories — frustration, relief, time saved, a team unblocked.",
            "It is also the most craft-intensive style. Every character needs design, rigging, and frame-level animation, so it sits at the top of the budget range and takes the longest to revise. Choose it when the story is about a person's problem, not the product's mechanics.",
          ],
        },
        {
          id: "motion-graphics",
          heading: "2. Motion Graphics and Kinetic Typography",
          body: [
            "Motion graphics animate shapes, icons, charts, interface elements, and text itself. There are no characters; the product's world is built from clean geometry and bold words that land on the beat. This is the native language of SaaS: dashboards, metrics, workflows, and before-and-after numbers all animate naturally.",
            "Because there are no characters to design and rig, motion graphics produce faster and revise cheaper than character animation, while looking modern and confident. It is the default recommendation for most B2B software explainers and product promos.",
          ],
        },
        {
          id: "hybrid",
          heading: "3. Screencast + Animation Hybrid",
          body: [
            "The hybrid style wraps real (or realistically recreated) product screens inside animated scenes: an animated intro sets up the problem, the actual interface demonstrates the solution, and animated callouts guide the eye. Product-led teams love it because prospects see the genuine UI while the story keeps explainer pacing.",
            "The trade-off is longevity. When your interface gets a redesign, the recorded sections date quickly. Hybrids work best for products with stable core screens, or when seeing the real product is the entire point of the video.",
          ],
        },
        {
          id: "whiteboard-3d",
          heading: "4. Whiteboard Animation and 5. 3D Product Animation",
          body: [
            "Whiteboard animation draws ideas as a hand sketches them, line by line. It is the teaching style: unbeatable for walking through frameworks, processes, and anything that benefits from one idea building on the last. It is budget-friendly and forgiving of long scripts, though it can feel dated for premium consumer brands.",
            "3D animation sits at the opposite end: your product is modeled and lit like a physical object, with cinematic camera moves. For apps, 3D device scenes and floating interface layers create a premium launch-video feel. It carries the highest production cost of any style here, so reserve it for launches and flagship pages where the impression justifies it.",
          ],
        },
        {
          id: "isometric-cutout",
          heading: "6. Isometric Animation and 7. Cutout / Collage",
          body: [
            "Isometric animation shows systems from a clean angled view: users, devices, servers, and data flows as one connected diagram in motion. Infrastructure, fintech, logistics, and platform products use it because it makes architecture feel simple and organized.",
            "Cutout and collage styles assemble photos, paper textures, and graphic shapes into playful scenes. They are fast to produce, distinctly memorable, and popular with consumer apps and social-first brands that want personality without a character-animation budget.",
          ],
        },
        {
          id: "comparison",
          heading: "Side-by-Side: Matching Style to Goal",
          body: [
            "Start from the job the video must do, not from the style you personally like. Emotional persuasion points to characters. Feature clarity points to motion graphics or a hybrid. Teaching points to whiteboard. Premium launch impressions point to 3D. System explanation points to isometric. Brand personality on a budget points to collage. Once the style is picked, our [Explainer Video Production Service](/services/explainer-video-production) produces a 60-second explainer from $349 as a single video (campaign packages from $449) in 48 to 72 hours. Current rates for every format are on the [Pricing Page](/pricing), and if you are torn between the two most common styles, our [Motion Graphics vs Animation](/blog/motion-graphics-vs-animation-saas) comparison breaks down that specific choice.",
          ],
          table: {
            headers: ["Style", "Best for", "Budget level"],
            rows: [
              ["2D character animation", "Emotional stories, consumer apps", "Higher"],
              ["Motion graphics / kinetic type", "B2B SaaS, data and feature stories", "Mid"],
              ["Screencast + animation hybrid", "Product-led demos, marketplaces", "Mid"],
              ["Whiteboard", "Teaching, frameworks, long ideas", "Lower"],
              ["3D product animation", "Launches, premium positioning", "Highest"],
              ["Isometric", "Platforms, infrastructure, fintech", "Mid"],
              ["Cutout / collage", "Playful brands, social-first apps", "Lower"],
            ],
          },
          callout: {
            type: "tip",
            title: "One style per video",
            text: "Mixing styles inside one video looks like indecision. If two styles genuinely fit, use the stronger one for the main video and save the other for a separate cut.",
          },
        },
      ],
      faqs: [
        {
          q: "What is the most popular explainer video style for SaaS?",
          a: "Motion graphics with kinetic typography is the most common choice for B2B SaaS, because product concepts like dashboards, metrics, and workflows animate naturally and the style produces quickly at a mid-level budget.",
        },
        {
          q: "Which explainer video style is cheapest?",
          a: "Whiteboard and cutout/collage styles are usually the most affordable because they avoid character rigging and complex scene animation. Motion graphics are the best value when you need a modern, product-focused look.",
        },
        {
          q: "Should my explainer video use characters?",
          a: "Use characters when the story is about a person's problem and emotional payoff. Skip them when the story is about the product's mechanics, data, or workflow — motion graphics usually explain those more clearly.",
        },
        {
          q: "Can I change the style later if I rebrand?",
          a: "Colors, fonts, and end screens are easy to update in most styles. Changing the core style itself means re-animating, so it is worth choosing deliberately at the start.",
        },
      ],
    },
  },
{
    slug: "motion-graphics-vs-animation-saas",
    title: "Motion Graphics vs Animation: Which Does Your SaaS Video Need?",
    headline: "Two terms the video industry uses loosely — defined plainly, with a decision framework for software teams.",
    excerpt:
      "Motion graphics and animation are not the same thing, and the difference decides what your video costs and how it feels. A clear breakdown for SaaS teams choosing a production style.",
    metaDescription:
      "Motion graphics vs animation: definitions, strengths, and costs compared — plus how SaaS explainer and walkthrough videos combine both, and how to choose for your product.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-13",
    readingTime: "6 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/P8ceM6b5eDc/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Motion Graphics",
      "Animation",
      "SaaS Explainer Video",
      "Video Production",
      "Kinetic Typography",
    ],
    content: {
      intro: [
        "Ask five video producers to define motion graphics versus animation and you will hear five confident, slightly different answers. The confusion is understandable — motion graphics is technically a branch of animation — but for a SaaS team buying a video, the distinction is practical: it changes what your video can do, how long it takes, and what it costs.",
        "Here is the working definition used in production. Animation, in the classic sense, brings characters and scenes to life: a person walks, reacts, and tells a story. Motion graphics animate graphic elements themselves — text, icons, charts, interface screens, shapes — without a living character at the center.",
        "Most SaaS videos you admire are motion graphics, or a blend. This guide explains where each approach wins, where each falls short, and how to choose without overpaying for the wrong one.",
      ],
      summaryBox: {
        headline: "Quick Summary: Motion Graphics vs Animation",
        points: [
          "Animation = characters and scenes with lifelike movement and emotion",
          "Motion graphics = text, icons, data, and UI elements in motion",
          "Motion graphics: faster to produce, easier to revise, native fit for software",
          "Character animation: stronger storytelling, higher cost, slower revisions",
          "Most SaaS explainers blend both — motion graphics for the product, light animation for the story",
        ],
      },
      sections: [
        {
          id: "definitions",
          heading: "The Real Difference, in One Idea Each",
          body: [
            "Animation answers the question: how would this character move and feel? A character animation pipeline designs a person or mascot, builds a rig so it can move, and animates expressions and actions frame by frame. The craft is acting, in drawn form.",
            "Motion graphics answers a different question: how should this information move so it is understood? A chart grows, a cursor glides to the right button, a headline lands word by word on the beat. The craft is clarity — every movement exists to direct attention.",
            "That is why the terms split along product lines: entertainment and brand storytelling lean on animation, while software, finance, and data products lean on motion graphics.",
          ],
        },
        {
          id: "motion-graphics-strengths",
          heading: "What Motion Graphics Does Best",
          body: [
            "Motion graphics is the natural language of software. Interfaces, dashboards, notifications, metrics, and workflows are already graphic elements, so animating them feels native rather than translated. Kinetic typography — text that moves with rhythm and emphasis — can carry an entire promo with no characters at all.",
            "Production is faster and revisions are cheaper, because changing a chart or a headline does not require re-animating a character's performance. For teams that ship and iterate quickly, that flexibility matters as much as the look.",
          ],
          listItems: [
            "Product and UI storytelling — screens, cursors, callouts, zooms",
            "Data and metrics — charts and numbers that build on screen",
            "Fast-turnaround promos and social cuts",
            "Videos that must survive small product updates",
          ],
        },
        {
          id: "animation-strengths",
          heading: "What Character Animation Does Best",
          body: [
            "Character animation wins wherever emotion is the message. A frustrated support agent, a relieved founder, a team celebrating — viewers mirror what characters feel, and that emotional shortcut is hard to replicate with shapes and text alone.",
            "It is also the stronger choice for mascot-driven brands and consumer products, where a recognizable character can carry a whole series of videos. The cost is real, though: character design, rigging, and performance animation take the longest of any explainer technique, and late script changes are expensive because every scene's acting must be redone.",
          ],
          listItems: [
            "Emotional, problem-and-relief story arcs",
            "Mascot and character-led brand series",
            "Consumer apps where personality is the differentiator",
          ],
        },
        {
          id: "blend",
          heading: "How SaaS Videos Actually Combine Both",
          body: [
            "In practice, the strongest SaaS videos rarely pick a pure side. A typical structure: light character animation in the opening ten seconds to establish a human problem, motion graphics through the middle to show the product solving it, and kinetic typography for the closing promise and call to action.",
            "Screencast walkthroughs lean even further into motion graphics — animated zooms, cursor smoothing, highlight boxes, and callouts are all motion graphics techniques applied to real screens. If you have watched a polished product tutorial, you have watched motion graphics do the heavy lifting.",
          ],
          callout: {
            type: "tip",
            title: "Budget rule of thumb",
            text: "Every minute of character acting costs several times more to produce and revise than a minute of motion graphics. Spend character budget only on the scenes where emotion does the selling.",
          },
        },
        {
          id: "choose",
          heading: "How to Choose for Your Product",
          body: [
            "Ask three questions. First, what is the video's job — emotional persuasion, product clarity, or teaching? Persuasion can justify characters; clarity and teaching almost always favor motion graphics. Second, how often will this video need updates? Fast-changing products should avoid heavy character scenes that lock the story in place. Third, where will it run? Homepage heroes can carry a story; in-product and help-center placements need clarity first.",
            "If you are unsure, start with motion graphics and add one short animated character moment at the open. You get the clarity and the revision-friendly budget, with just enough humanity to make the story land.",
            "For the software-specific version of this decision, see our [SaaS Motion Graphics Guide](/blog/saas-motion-graphics-guide-2026). If you want it produced for you, our [Explainer Video Production Service](/services/explainer-video-production) covers both styles, with current rates on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "Is motion graphics a type of animation?",
          a: "Yes — motion graphics is a branch of animation focused on moving graphic elements like text, icons, and interfaces, rather than characters. In production, the terms signal different pipelines, timelines, and costs.",
        },
        {
          q: "Which is better for a SaaS explainer video?",
          a: "For most B2B SaaS, motion graphics is the better default: it shows the product clearly, produces faster, and revises cheaply. Add character animation when the story depends on emotion or a mascot.",
        },
        {
          q: "Why is character animation more expensive?",
          a: "Characters must be designed, rigged, and animated performance by performance. Changing a line of dialogue can mean re-animating a scene, while a motion graphics change is often just new text or a swapped chart.",
        },
        {
          q: "Can motion graphics work for a product launch?",
          a: "Absolutely — many launch videos are pure motion graphics. Bold kinetic typography, animated UI moments, and strong sound design create a premium launch feel without characters.",
        },
      ],
    },
  },
{
    slug: "ai-ugc-ad-hooks-first-3-seconds",
    title: "AI UGC Ad Hooks: How to Test the First 3 Seconds",
    headline: "The opening hook decides whether your AI UGC ad gets watched or skipped. Here is a practical system for writing and testing hooks before you scale spend.",
    excerpt:
      "AI makes it cheap to produce UGC-style ads, which means the bottleneck is no longer production — it is the first three seconds. This guide breaks down the hook types that stop the scroll, and a simple testing system for finding your winners.",
    metaDescription:
      "AI UGC ad hooks decide whether viewers stay or skip. Learn the hook types that work and how to test the first 3 seconds before scaling ad spend.",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-26",
    readingTime: "7 min read",
    category: "AI Video & Ads",
    featuredImage: "https://img.youtube.com/vi/AF_MrFEaAMU/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "AI UGC Ads",
      "UGC Hooks",
      "Ad Testing",
      "AI Video Ads",
      "SaaS Marketing",
    ],
    content: {
      intro: [
        "Every AI UGC ad lives or dies in its first three seconds. The viewer is scrolling fast, the sound is often off, and your video is one thumb-flick away from disappearing. If the opening line does not create a reason to stay, nothing after it matters — not the demo, not the offer, not the call to action.",
        "AI production has made the rest of the ad easy. You can generate a presenter, a voice, and a finished video in hours instead of weeks. That flips the old bottleneck: production is no longer the scarce resource, attention is. The teams getting results from AI UGC are not making one perfect ad — they are making many openings and letting the audience pick the winner.",
        "This guide covers what a hook actually is, the five hook types that consistently stop the scroll for software and app ads, and a simple testing workflow for finding your best first three seconds before you put real budget behind them.",
      ],
      summaryBox: {
        headline: "Quick Summary: Testing AI UGC Hooks",
        points: [
          "The hook is the first 1–3 seconds: the opening line, the first visual, and the on-screen text — judged as one unit",
          "Test 3–5 hooks per ad concept, changing only the opening so results are readable",
          "Judge hooks against your own account's baseline, not published industry benchmarks",
          "Keep the body of the ad identical during hook tests; scale the winner, then test bodies",
          "Production cost per variation is low with AI — spend your effort on writing openings, not polishing losers",
        ],
      },
      sections: [
        {
          id: "why-three-seconds",
          heading: "Why the First Three Seconds Decide the Ad",
          body: [
            "Feed-based ads are not watched the way videos on a landing page are watched. There is no commitment and no context — the viewer did not choose your video, it interrupted them. In that environment the opening has one job: interrupt the scroll with something that feels personally relevant.",
            "This is why two AI UGC ads with identical demos can perform completely differently. The body of the ad earns the click, but the hook earns the watch. A weak opening means the strongest product demo in the world gets seen by almost nobody.",
            "The practical consequence: budget and effort should be allocated in the same ratio as importance. If the hook decides whether the ad gets a chance, then producing five openings for one concept is a better investment than producing one opening five times more polished.",
          ],
        },
        {
          id: "hook-types",
          heading: "Five Hook Types That Work for Apps and SaaS",
          body: [
            "Most winning UGC openings for software fall into five patterns. None of them require hype or fake claims — they work because they name something the viewer already feels.",
          ],
          listItems: [
            "The call-out: name the exact viewer — 'If you run a small agency and still chase invoices in spreadsheets…' — specificity makes the right people stop",
            "The problem-first open: state the painful moment before the product — 'I used to spend every Sunday night reconciling payments by hand'",
            "The myth-bust: challenge a default assumption — 'You don't need a bigger team to handle support. You need to stop answering the same question twice'",
            "The result-first open: lead with the outcome, then explain — 'This app turned my 40-minute reporting task into about four minutes' (illustrative — swap in a timed result from your own product)",
            "The curiosity gap: open a loop the viewer wants closed — 'The setting most teams never turn on is the one that saves the most clicks' (illustrative line — only use a claim your product can prove)",
          ],
        },
        {
          id: "how-to-test",
          heading: "A Simple Hook Testing System",
          body: [
            "Testing hooks is not complicated, but it does need discipline. Write one ad concept with a body you are happy with — the demo, the proof, the call to action. Then write three to five different openings for that same body and produce each version. Everything after second three stays identical, so any difference in performance is the hook's doing.",
            "Run the variations with equal, modest budgets and the same audience. Watch two things: how many people stay past the opening (the earliest retention signal your platform shows you) and how many take the next step — a click, a trial start, an install. Compare each hook against your own account's running baseline for similar ads. Published 'good hook rate' numbers from other industries and other accounts will mislead you; your baseline is the only honest yardstick.",
            "Kill clearly losing hooks early and let close calls run longer. When one opening clearly beats the rest, it becomes the control: scale it, and start the next test round against it — new hooks first, then new bodies behind the winning hook.",
          ],
          callout: {
            type: "tip",
            title: "One variable at a time",
            text: "If you change the hook, the presenter, and the offer in the same test, you will learn which ad won but not why. Hook tests change only the opening — everything else stays frozen.",
          },
        },
        {
          id: "creative-testing-workflow",
          heading: "The Creative-Testing Workflow, Round by Round",
          body: [
            "Hook testing works best as a repeating round, not a one-off experiment. Each round changes one layer, keeps a control, and writes the result into your hook library before the next round starts. That discipline is what turns a handful of ads into a system you can brief again next month.",
            "A practical cadence for a small team is one round per week while a campaign is active: hooks first, because they decide whether anything else gets seen; then bodies behind the winning hook; then offers and calls to action. If a round produces no clear winner, that is still a result — it usually means the concept, not the opening, needs rethinking.",
          ],
          table: {
            headers: ["Round", "Change only this", "Keep frozen", "Decision rule"],
            rows: [
              ["1 — Hooks", "3–5 openings for one concept", "Body, presenter, offer, audience, budget split", "Winner = best retention past the opening plus clicks/installs vs your own baseline"],
              ["2 — Bodies", "Demo order, proof, story behind the winning hook", "Winning hook, offer, audience", "Keep the body that turns watches into next steps, not just longer watches"],
              ["3 — Offer/CTA", "Call to action, landing promise, price framing", "Winning hook and body", "Judge on completed next steps; a click lift with no completions is not a win"],
              ["4 — Refresh", "New hooks against the current control", "Current best full ad as control", "Replace the control only when a challenger beats it on the same measures"],
            ],
          },
        },
        {
          id: "production-workflow",
          heading: "Producing Hook Variations With AI",
          body: [
            "This is where AI production earns its keep. Recording five openings with a human creator means five briefs, five deliveries, and five invoices. With an AI presenter workflow, the marginal cost of each extra opening is a few lines of script and a short render — so the testing system above becomes affordable for small teams, not just big advertisers.",
            "Two production details matter more than the rest. First, captions: a large share of feed viewing happens muted, so the hook must work as on-screen text, not just as spoken words. Burn the opening line into the frame in large, readable text. Second, the first frame itself: the face, the setting, and the text overlay in frame one are part of the hook. A presenter mid-blink over a cluttered background wastes the most valuable frame you own.",
            "Keep a hook library as you test. Every opening you write — winners and losers — goes into a document with its result next to it. After a few rounds, patterns emerge about what your specific audience responds to, and those patterns are worth more than any generic hook list, including the one in this article.",
          ],
        },
        {
          id: "hook-first-example",
          heading: "What a Hook-First Opening Looks Like",
          body: [
            "Penny's 20-second portfolio example is a useful first-frame lesson: the product, the motion and the promise are all visible immediately, with no logo build or presenter introduction spending the opening seconds. That is the standard a hook test is trying to reach — the viewer knows what this is and why it might matter before they decide to stay or swipe.",
            "The same discipline applies whatever the format: Nexus AI's launch promo leads with the product moment, Bloom's app film opens on the interface itself, and Invoy's 17-second cut is built around one paid-on-time outcome. None of them spends its opening on branding. When you write hook variations, judge every opening against that bar: product or problem visible in frame one, claim readable with the sound off, and a reason to watch the next five seconds.",
          ],
          video: {
            videoId: "P8ceM6b5eDc",
            title: "Penny — 20-second kinetic UI promo",
            subtitle: "Product, motion and promise in the first frame: no logo build, no slow introduction.",
            category: "AI/social ad example",
            duration: "0:20",
            projectId: "penny-kinetic-ui-promo",
          },
        },
        {
          id: "mistakes",
          heading: "Hook Mistakes That Waste Good Ads",
          body: [
            "The most common mistake is the slow build: logo animations, 'Hey guys, welcome back,' or a presenter introducing themselves. Your name and brand earn attention later; the opening must spend its three seconds entirely on the viewer. A close second is the vague promise — 'This app will change your life' says nothing, while 'This app reconciles your invoices while you sleep' says something testable.",
            "Also avoid hooks the ad cannot pay off. A curiosity gap that the body never closes, or a result the product cannot actually deliver, may win the watch and lose the trust — and platforms notice the difference between clicks and satisfied clicks. Every hook in this guide's list works with honest claims; if a hook only works when exaggerated, it is the wrong hook.",
            "Ready to put this into practice? Our [AI UGC & Product Ad Service](/services/ai-ugc-ads) produces hook-tested ad sets for apps and SaaS, and our breakdown of [AI UGC Video Ads: Cost and ROI](/blog/ai-ugc-video-ads-cost-roi-guide) covers what a testing programme should budget. AI UGC ads are $140–$210 per ad during the 30% sale until 31 Dec 2026 (regular $200–$300 per ad). Compare tiers on the [Pricing Page](/pricing) when you are ready to brief a batch.",
          ],
        },
      ],
      faqs: [
        {
          q: "How many hooks should I test for one ad concept?",
          a: "Three to five is the practical range. Fewer than three gives you little signal about what your audience responds to; more than five usually spreads a small budget too thin to read results clearly. As budgets grow, test in rounds — five hooks, keep the winner, write five more against it.",
        },
        {
          q: "How long should a hook test run before I decide?",
          a: "Long enough for each variation to gather a meaningful number of impressions on your account — for most small advertisers that means a few days per round rather than a few hours. Decide on retention past the opening plus clicks or installs combined, not on either metric alone, and judge against your own baseline results.",
        },
        {
          q: "Do AI presenter hooks perform differently from real creator hooks?",
          a: "The hook mechanics are identical — the opening line, first frame, and captions do the same work in both. What changes is production economics: AI makes each additional variation cheap, so you can test more openings. Authenticity of delivery still matters, which is why scripts should be written like a person talking, not like ad copy.",
        },
        {
          q: "Should the hook mention my product's name?",
          a: "Usually not in the first line. The opening should name the viewer's problem, situation, or desired result. Introduce the product once the viewer has a reason to care — typically right after the hook, at the start of the body. Brand-first openings are one of the most common reasons good ads get skipped.",
        },
        {
          q: "What should I test after I find a winning hook?",
          a: "Keep the winning hook as your control and test the body behind it next — demo order, proof and story — then the offer and call to action. Changing one layer per round is what tells you why an ad won. Once a full ad is your control, write fresh hooks against it rather than starting from zero.",
        },
      ],
    },
  },
{
    slug: "app-store-preview-video-guide",
    title: "What to Put in an App Store Preview Video (And What to Leave Out)",
    headline: "An app preview video sits in the first slot of your store listing and plays before a single review is read. Here is how to plan one that shows the app at its best — honestly.",
    excerpt:
      "Your app preview video is the first thing most visitors see on your store page, and it has about five seconds to justify the install. This guide covers what to include, what gets previews rejected or ignored, and a simple structure that works in 30 seconds.",
    metaDescription:
      "App Store preview video guide: Apple and Google Play rules checked 21 Dec 2026, a 30-second structure, a store-vs-social decision table, and what to leave out.",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-21",
    readingTime: "7 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/Ro9uMMmXLmo/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "App Store Preview",
      "App Marketing",
      "App Promo Video",
      "Mobile Apps",
      "ASO",
    ],
    content: {
      intro: [
        "On your app's store page, the preview video sits ahead of everything else. It autoplays silently as visitors scroll, and for many of them it is the entire pitch — they will decide to install or move on before reading a single line of your description. That makes the preview the highest-leverage 30 seconds in your app's marketing.",
        "It is also the most constrained video you will ever make. Store previews must be built primarily from real captures of your app, they must not promise anything the app does not do, and they compete against the visitor's thumb the whole time. Many previews fail not because they look bad, but because they show the wrong things: login screens, loading spinners, and feature tours that start with the least interesting screen in the app.",
        "This guide covers what a preview video should contain, what to deliberately leave out, the platform rules that matter, and a shot structure you can plan on one page before any production starts.",
      ],
      summaryBox: {
        headline: "Quick Summary: App Store Preview Videos",
        points: [
          "Apple: 15–30 seconds, up to three previews per supported device size and language — plan for 25–30 and put the core experience in the first 5",
          "Google Play: one preview video added by YouTube URL (public or unlisted, ads off, embeddable); only the first 30 seconds autoplay, muted",
          "Structure: core loop first, then 3–4 key flows, one outcome statement, app name to close",
          "Sound: previews autoplay muted — captions and large text overlays carry the message",
          "Leave out: login walls, settings, long logo intros, and any feature the current build cannot do",
        ],
      },
      sections: [
        {
          id: "what-it-is",
          heading: "What a Preview Video Actually Has to Do",
          body: [
            "A preview is not a trailer and it is not an ad, even though it borrows from both. Its job is narrower: show a prospective user what using the app actually feels like, fast enough that they understand the core value before their attention expires. Store listings allow multiple previews per localization, and the first one does almost all of the work — most visitors never swipe to the second.",
            "Because previews autoplay in the listing, the opening frame matters as much as the opening second. A static splash screen or a logo wastes the autoplay entirely. The first frame should already be the app doing the thing it is known for.",
          ],
        },
        {
          id: "the-rules",
          heading: "The Rules That Get Previews Rejected",
          body: [
            "Apple's review of preview videos focuses on honesty and source material. The preview must be captured from the app itself — footage of people using devices, hands tapping screens, or scenes the app cannot produce are not acceptable substitutes for in-app capture. Minor framing, device bezels, and text overlays are fine; the core footage has to be your real interface doing real tasks.",
            "The technical specs, checked against Apple's official documentation on 21 December 2026: previews run 15–30 seconds, you can upload up to three per supported device size and language, files are H.264 (.mov, .m4v or .mp4) or ProRes 422 HQ (.mov) at no more than 30 frames per second and 500MB, previews appear before screenshots, and the poster frame defaults to the frame at 5 seconds unless you set your own. Current iPhone accepted resolution is 886 × 1920 portrait or 1920 × 886 landscape. Always re-check [Apple's app preview specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications) before export, because device sizes change.",
            "Accuracy rules are just as strict. Do not show features that are not in the current build, do not imply results the app cannot deliver, and avoid pricing claims and time-sensitive offers in the video itself. If your app changes significantly, the preview is expected to change with it — a preview showing a removed feature is a rejection and a user-trust problem at the same time.",
          ],
          callout: {
            type: "warning",
            title: "Plan around review, not around it",
            text: "A preview is reviewed with your app submission. A rejected preview can hold up a release, so build the video from the shipping build's real screens and keep every claim provable inside the app.",
          },
        },
        {
          id: "apple-vs-google",
          heading: "Apple Preview, Google Play Video, or Social Cut? Decide First",
          body: [
            "The same app film rarely fits all three placements unchanged. Apple's preview is a short file uploaded to App Store Connect and built from real in-app capture. Google Play takes no file at all: you add one preview video by pasting a YouTube URL into the main store listing, and that video must be public or unlisted, have ads turned off, not be age-restricted, and be embeddable — with a 1024 × 500 feature graphic as its cover image. Google recommends showing the actual in-app experience within the first 10 seconds, keeping at least 80% of the video representative of real use, and keeping it short because only the first 30 seconds autoplay, muted; landscape and portrait are both supported, with no black bars on a portrait video. Those Google Play rules were checked against [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9866151) on 21 December 2026. A social cut answers to neither store: it needs a hook and captions for a feed, and it can use motion and framing a store preview cannot.",
          ],
          table: {
            headers: ["Placement", "Format rule", "Length that matters", "What it must show"],
            rows: [
              ["Apple App Store preview", "File upload; up to 3 per device size and language; H.264 or ProRes 422 HQ, max 30fps", "15–30 seconds, hard limits", "Real in-app capture of the shipping build"],
              ["Google Play preview video", "One YouTube URL; public or unlisted, ads off, embeddable, not age-restricted", "No stated maximum; first 30 seconds autoplay muted", "Real experience early — Google recommends within 10 seconds, 80% representative"],
              ["Social / homepage cut", "Feed formats (9:16, 1:1, 16:9); no store review", "Hook in the first 3 seconds; length by platform", "One outcome, captioned for muted viewing; motion framing allowed"],
            ],
          },
        },
        {
          id: "examples",
          heading: "Three App Films, Three Placement Lessons",
          body: [
            "Bloom's 20-second film below is a social-first promo: an exploded 3D interface with kinetic type. It is exactly the kind of motion that works in a feed — and exactly what must be rebuilt from real screen capture before it could serve as an Apple preview. See the [Bloom case page](/work/bloom-3d-app-promo) for how it was made.",
            "Voyalo's 37-second travel demo shows the opposite problem: a clear packing-and-itinerary flow that runs past Apple's 30-second ceiling, so the store version needs a tighter cut even though the full film suits Google Play's autoplay window and social use — see the [Voyalo case page](/work/voyalo-travel-app-demo). Caremint's 31-second telehealth film is built around three taps — find a doctor, book a slot, join the consultation — with reassurance placed at the booking decision point; that structure trims naturally to a store preview because the core loop is already the whole story. See the [Caremint case page](/work/caremint-telehealth-booking-app).",
          ],
          video: {
            videoId: "kqmPTZOBv9k",
            title: "Bloom — 20-second social-first app promo",
            subtitle: "Exploded 3D interface and kinetic type: built for the feed, rebuilt from real capture for the store.",
            category: "App promo example",
            duration: "0:20",
            projectId: "bloom-3d-app-promo",
          },
        },
        {
          id: "what-to-include",
          heading: "What to Put In: A 30-Second Structure",
          body: [
            "The structure that works for most apps is a compressed version of the user's best session. Start with the core loop — the single action the app exists for — completed once, quickly, in the first five to ten seconds. Then show three or four supporting flows, each in a few seconds, chosen by how often real users do them rather than how impressive they look. Close with the outcome the app delivers, stated in one short line of text, and the app's name.",
          ],
          listItems: [
            "Seconds 0–5: the core action, started immediately — no intro, no logo, no sign-in screen",
            "Seconds 5–20: three or four key flows, one idea each, cut on the action so the pace never stalls",
            "Seconds 20–27: the result or payoff screen — the dashboard, the finished creation, the booked thing",
            "Seconds 27–30: app name and one-line promise as a clean end card",
            "Throughout: short text overlays written for muted autoplay — verbs first, five words or fewer per overlay",
          ],
        },
        {
          id: "what-to-leave-out",
          heading: "What to Leave Out",
          body: [
            "The leave-out list saves more previews than the include list. Sign-in and onboarding screens are the biggest offenders: they are necessary in the product and deadly in the preview, because they show friction instead of value. Settings pages, profile screens, and empty states have the same problem — they are real parts of the app that sell nothing.",
            "Also cut anything slow. Loading spinners, long transitions, typing out full forms, and scrolling through feeds all burn seconds that the structure above cannot spare. Where a real flow is slow, show its start and its result and cut the middle — that is editing, not deception, as long as the result shown is the result the user actually gets.",
            "Finally, leave out other brands. Notifications from other apps, competitor comparisons, and store badges inside the video all create review risk and date the video quickly.",
          ],
        },
        {
          id: "production-notes",
          heading: "Production Notes That Make or Break the Preview",
          body: [
            "Capture at the highest resolution your target devices use, and record a clean demo account: realistic data, no personal information, no test gibberish in text fields. Reviewers and users both notice placeholder content. Add a subtle zoom or highlight on the exact element being tapped — store visitors are watching on small screens, often without sound, and need to be shown where to look.",
            "Treat the preview as a living asset. Budget for a refresh whenever a major redesign ships, and watch your listing's conversion after each change the same way you would watch an ad test.",
            "If you want the production handled end to end, our [App Demo Video Service](/services/app-demo-video) covers App Store previews, Google Play videos and social cuts as separate deliverables, so each placement gets a cut that fits its rules. Packages start at $314 until 31 Dec 2026 (regular $449) and a single app walkthrough at $244 (regular $349), with package turnaround of 2–5 business days; full tiers are on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "How long can an App Store preview video be?",
          a: "Between 15 and 30 seconds per preview on Apple's App Store — both limits are hard, so a 14-second or 31-second file is rejected. In practice, plan the structure to land in 25–30 seconds and make sure the core value lands in the first five. Google Play states no maximum length, but only the first 30 seconds autoplay, so the same discipline applies there.",
        },
        {
          q: "Can a preview video use animation instead of real app footage?",
          a: "Only around the edges. The substance of the preview must be real capture of your app in use — animated scenes, device lifestyle shots, or rendered interfaces that do not exist in the app risk rejection. Stylized framing, zooms, and text overlays on top of real captures are the accepted way to polish a preview.",
        },
        {
          q: "How many preview videos should a listing have?",
          a: "Apple allows up to three previews per supported device size and language; Google Play allows one preview video per store listing. The first preview does nearly all the work on either store, so one strong preview beats three average ones. Add a second Apple preview only when you have a genuinely different audience or use case to show, such as a separate flow for a different user type.",
        },
        {
          q: "What does an app preview video cost to produce?",
          a: "Because previews are short and built from your own app's capture, they sit at the affordable end of product video. At ExplainerAce a single app walkthrough is $244 until 31 Dec 2026 (regular $349), and packages that bundle a master film with social cuts start at $314 (regular $449) with 2–5 business day turnaround. Current tiers are listed on the pricing page.",
        },
        {
          q: "Can I use the same video on the App Store and Google Play?",
          a: "Usually not unchanged. Apple needs a 15–30 second file built from real in-app capture, uploaded per device size and language. Google Play needs a YouTube URL — public or unlisted, ads off, embeddable — and autoplays only the first 30 seconds, muted, over your feature graphic. Plan one shoot and two edits: a tight store-capture cut for Apple, and a YouTube-hosted cut for Google Play and social.",
        },
      ],
    },
  },
{
    slug: "how-to-write-saas-demo-video-script",
    title: "How to Write a SaaS Demo Video Script (Template + 60-Second Structure)",
    headline: "A 60-second demo script is roughly 140 words arranged in the right order. This template shows the order, the timing, and the lines to write in each block.",
    excerpt:
      "Most SaaS demo scripts fail before production starts: they open with the company, tour features in menu order, and end without asking for anything. This template gives you the 60-second structure, a timing table, and a fill-in script skeleton that works for walkthroughs, homepage demos, and sales follow-ups.",
    metaDescription:
      "Write a SaaS demo video script with a proven 60-second structure: hook, problem, demo beats, proof and CTA — plus a timing table and copy-ready template.",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-13",
    readingTime: "7 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/dYvGjP_Bi60/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Demo Video Script",
      "SaaS Walkthrough",
      "Video Script Template",
      "Product Demo",
      "Screencast",
    ],
    content: {
      intro: [
        "A demo video is made or lost at the script stage. Expensive animation cannot rescue a script that opens with your company history, and a great script makes even a simple screencast persuasive. The good news is that a working demo script is not an act of creativity — it is a structure, and the structure can be copied.",
        "The constraint that shapes everything is arithmetic. A natural speaking pace runs at roughly 130–150 words per minute, so a 60-second demo gives you about 140 words total. That is not much. Every sentence has to earn its place, which is exactly why the order of those sentences matters more than their polish.",
        "Below is the five-block structure used for 60-second SaaS demos, with timings, the word budget for each block, what each block must accomplish, and a fill-in template at the end you can write your own script into today.",
      ],
      summaryBox: {
        headline: "Quick Summary: The 60-Second Demo Script",
        points: [
          "Total budget: about 130–150 words for 60 seconds at a natural pace — write to the budget, then cut",
          "Five blocks: hook (0–5s), problem (5–15s), demo beats (15–40s), proof (40–50s), call to action (50–60s)",
          "One video, one job: pick a single viewer and a single action the video should produce",
          "Show outcomes before steps — the viewer must see the result before you show the clicks that create it",
          "Write for the ear: short sentences, spoken aloud, no feature names the viewer has not been given a reason to want",
        ],
      },
      sections: [
        {
          id: "before-you-write",
          heading: "Before You Write: One Viewer, One Job",
          body: [
            "Scripts go wrong when they try to speak to everyone. A demo for a founder evaluating your tool and a demo for a new user learning it are different videos with different scripts — mixing them produces a video that is too shallow for one audience and too salesy for the other. Before writing a line, answer two questions in writing: who exactly is watching, and what single action should they take when it ends — start a trial, book a call, or complete a setup step.",
            "Then list the three product moments that prove your promise. Not features — moments: the screen where the viewer sees the outcome they want. These three moments become your demo beats, and everything else in the product, however proud you are of it, stays out of this video.",
          ],
        },
        {
          id: "the-structure",
          heading: "The 60-Second Structure, Block by Block",
          body: [
            "Each block below has one job. If a sentence does not do its block's job, it belongs in a different video.",
          ],
          table: {
            headers: ["Block", "Timing", "Words", "Job"],
            rows: [
              ["Hook", "0–5s", "~12", "Name the viewer's situation or pain so precisely they keep watching"],
              ["Problem", "5–15s", "~25", "Show the cost of the current way — time, errors, or money"],
              ["Demo beats", "15–40s", "~60", "Show the three proof moments, outcome first, then the action that creates it"],
              ["Proof", "40–50s", "~25", "One credibility element: a result, a customer type, or a number you can stand behind"],
              ["Call to action", "50–60s", "~20", "One clear next step, repeated visually on the end card"],
            ],
          },
        },
        {
          id: "writing-each-block",
          heading: "Writing Each Block Well",
          body: [
            "The hook is a sentence about the viewer, never about you. 'Meet the platform that…' is about you. 'Still exporting reports by hand every Friday?' is about the viewer, and it is the difference between a video that gets watched and one that gets skipped. Write five candidate hooks and pick the most specific one — specificity is what makes the right viewer feel named.",
            "In the demo beats, reverse the instinct to narrate clicks. Say the outcome first ('Your invoice is already reconciled'), then show the one or two actions that produced it. Viewers remember results and forget steps; the steps are only there to make the result believable. The proof block then answers the viewer's silent question — 'does this work for anyone like me?' — with the strongest honest evidence you have. Finish with exactly one call to action. Two options ('start a trial or book a demo') halve the response to each.",
          ],
          listItems: [
            "Read every draft aloud — lines that look fine on paper often trip when spoken",
            "Cut adjectives before you cut content: 'powerful, seamless, robust' spend words and say nothing",
            "Name screens as you write ('CUT TO: dashboard') so the script doubles as a shot list for production",
            "Keep sentences under fifteen words; the voiceover artist and the viewer will both thank you",
          ],
        },
        {
          id: "template",
          heading: "The Fill-In Template",
          body: [
            "Copy this skeleton and replace the brackets. It is deliberately plain — the polish comes from the specifics of your product, not from clever wording.",
            "HOOK: 'If you [specific situation], you already know [specific pain].' PROBLEM: 'Doing it the usual way means [cost in time, errors, or money] — every [day/week/month].' DEMO: 'With [product], you [action] — and [outcome appears]. Then [second action], and [second outcome]. Finally, [third outcome], without [old painful step].' PROOF: 'Teams like [customer type] use it to [result].' CTA: 'Start your free trial at [domain] — [one low-friction detail, e.g. no card required].'",
            "Written out at natural length, that skeleton lands at 130–150 words — a full 60-second script. If your draft runs long, the problem block is usually where the fat is; if it runs short, add one more demo beat rather than more setup. For the same structure broken into timed shots with word budgets, use our [60-Second Product Demo Script Template](/blog/60-second-product-demo-script-template).",
          ],
        },
        {
          id: "mistakes-and-next-steps",
          heading: "Common Script Mistakes, and What Happens After the Script",
          body: [
            "Three mistakes account for most weak demos. The menu tour: scripting the interface in left-to-right order instead of in proof order. The double opening: a logo sting plus an introduction plus a hook, spending fifteen seconds before the first useful sentence. And the orphan CTA: ending on 'thanks for watching' instead of an action. All three are script problems, which means all three are free to fix before production starts.",
            "Once the script is locked, it drives everything downstream — the storyboard, the capture list, the voiceover, and the edit. If you would rather hand the whole chain over, our [SaaS Walkthrough Video Service](/services/saas-walkthrough-video) works from script to finished video, and our guide to [Top SaaS Product Walkthrough Examples](/blog/top-saas-product-walkthrough-examples) shows what strong finished demos look like. Rates for every format are on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "How many words should a 60-second demo video script be?",
          a: "About 130–150 words. Natural voiceover pace runs at roughly 130–150 words per minute, and leaving small pauses for on-screen action keeps the video from feeling rushed. If your script is over 170 words, it will either run long or sound hurried — cut setup and adjectives first.",
        },
        {
          q: "Should one demo video cover all my product's features?",
          a: "No. Cover the three moments that prove the video's single promise. Feature-complete demos are tours, and tours are for users who already signed up. Prospects need a reason to start; a focused demo gives them one, and the full tour can live in your onboarding and help-center videos instead.",
        },
        {
          q: "What if my product needs more than 60 seconds to explain?",
          a: "Then it probably needs more than one video, not a longer one. Split by job: a 60-second homepage demo that sells the core outcome, then focused walkthroughs for each workflow. If a single video truly must run longer, keep the same five-block structure and expand the demo beats — never expand the opening.",
        },
        {
          q: "Who should write the demo script — marketing or product?",
          a: "The first draft should come from whoever talks to customers most, because the hook and problem blocks must use the customer's words, not the product's vocabulary. Product knowledge matters most in the demo beats, where accuracy is checked. In practice: draft from customer language, verify against the product, then read it aloud before anyone calls it finished.",
        },
      ],
    },
  },
{
    slug: "saas-onboarding-video-best-practices",
    title: "SaaS Onboarding Videos: 9 Best Practices That Reduce Support Tickets",
    headline: "Every repeat question in your support inbox is an onboarding gap. These nine practices turn onboarding videos into the answers users actually find — and watch.",
    excerpt:
      "Onboarding videos fail when they tour the product instead of completing the user's first task. This guide covers the nine practices that make onboarding video work: task-first planning, ruthless length control, placement where questions happen, and a maintenance habit that keeps videos true after every release.",
    metaDescription:
      "SaaS onboarding videos: 9 best practices plus a first-task pathway, welcome vs setup vs help videos, in-app placement, and keeping videos current.",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-17",
    readingTime: "8 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/npUb2yMfLPo/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "SaaS Onboarding",
      "Onboarding Videos",
      "Customer Support",
      "Product Walkthrough",
      "User Activation",
    ],
    content: {
      intro: [
        "Support tickets are a map of your onboarding gaps. When the same 'how do I…' question arrives for the tenth time, the product has already told you exactly which video is missing. Teams that treat onboarding video as a support-reduction system — not a marketing extra — end up with both calmer inboxes and faster activation.",
        "The failure mode is easy to recognise: a twelve-minute product tour, recorded once, that walks every menu in order and answers no specific question completely. Users do not need a tour. They need the three or four tasks that stand between signup and their first real result, each explained at the moment they attempt it.",
        "These nine practices come from that task-first view of onboarding. They cover what to record, how long to make it, where to put it, and — the part most teams skip — how to keep it true after the next release changes the interface.",
      ],
      summaryBox: {
        headline: "Quick Summary: Onboarding Videos That Work",
        points: [
          "Plan from support tickets and drop-off points, not from the feature list",
          "One video per task, most between 60 seconds and 3 minutes",
          "Place videos where the question happens: in-app empty states, checklists, and the help center",
          "Show the completed result first, then the steps — users stay when they can see the destination",
          "Assign an owner and a review trigger for every video, or they silently go stale after releases",
          "Sequence the set as a first-task pathway: welcome, setup, first win, then help videos for repeat questions",
        ],
      },
      sections: [
        {
          id: "practices-1-5",
          heading: "Practices 1–5: Plan and Produce Around Tasks",
          body: [
            "The first five practices decide what gets made and how. They share one principle: the unit of onboarding video is the completed task, not the feature area.",
          ],
          listItems: [
            "1. Start from the inbox: rank your last month's support questions and your onboarding drop-off points; the top repeats become your first videos, in that order",
            "2. One task per video: 'Connect your first integration' is a video; 'Integrations overview' is not — single-task videos get found, finished, and reused in ticket replies",
            "3. Result first, steps second: open on the finished state ('This is what a connected account looks like'), then rewind and show how to get there",
            "4. Keep it between 60 seconds and 3 minutes: if a task needs longer, it is two tasks — split at the point where the user gets a visible win",
            "5. Narrate the why at decision points only: one short reason where users commonly choose wrong, silence everywhere else — narration that describes every click teaches nothing and ages badly",
          ],
        },
        {
          id: "practices-6-9",
          heading: "Practices 6–9: Placement, Findability, and Staying Current",
          body: [
            "A perfect video in the wrong place reduces nothing. The last four practices are about the video being present at the moment of confusion — and still being correct six months from now.",
          ],
          listItems: [
            "6. Embed where the question happens: the empty state of the relevant screen, the onboarding checklist step, and the help-center article answering the same question — all three, not one",
            "7. Title videos like tickets: use the user's words ('How do I invite my team?') rather than feature names ('Team Management'), so search — in your help center and on Google — matches how people actually ask",
            "8. Close the loop with support: give agents the video links as saved replies; every ticket answered with a video instead of a paragraph is a ticket that does not repeat",
            "9. Assign ownership and a review trigger: each video gets a named owner, and any release that touches its screens puts it on a review list the same week — a wrong video is worse than none, because it teaches users to distrust all of them",
          ],
        },
        {
          id: "welcome-setup-help",
          heading: "Welcome, Setup, or Help Video? Three Different Jobs",
          body: [
            "Most onboarding sets blur three different jobs into one long tour. Separating them is what makes each video short enough to finish. A welcome video orients; a setup video gets the account working; a help video answers one repeat question at the moment it is asked. If a draft tries to do two of these jobs, split it before recording.",
          ],
          table: {
            headers: ["Video type", "Job", "Where it lives", "Typical length"],
            rows: [
              ["Welcome", "Confirm the user is in the right place and point at the first task", "First login screen, welcome email", "Under 60 seconds"],
              ["Setup", "Complete the configuration steps that block first use: account, data, integrations, permissions", "Onboarding checklist, setup wizard", "1–3 minutes per step"],
              ["First-task walkthrough", "Take the user from a working account to their first real result", "Empty state of the core screen, checklist", "1–3 minutes"],
              ["Help video", "Answer one repeat question in the user's own words", "Help-centre article, in-app tooltip, saved support reply", "60 seconds–3 minutes"],
            ],
          },
        },
        {
          id: "first-task-pathway",
          heading: "Build the First-Task Pathway, Not a Feature Tour",
          body: [
            "The first-task pathway is the shortest route from signup to the first result the user would describe as value: the first automation running, the first report shared, the first patient booked. Map that route on one page before scripting anything. Every step on the route that needs explaining becomes one video; everything off the route waits until support data asks for it.",
            "The Prim Automation walkthrough below shows the teaching pattern a first-task video needs for a multi-step workflow: one connected sequence — trigger, node connections, execution logs — shown in order, so the viewer always knows which step they are on and what a finished setup looks like. See the [Prim Automation case page](/work/prim-automation) for the production detail.",
          ],
          listItems: [
            "Name the first win in the user's words, not the feature name: 'my first automation ran', not 'workflow builder overview'",
            "List only the blockers on that route: setup steps, permissions, and the two or three decisions new users get wrong",
            "Order videos by the route, and end each one by naming the next step, so the set reads as a path rather than a playlist",
            "Place each video at its step in the product — checklist, empty state, or setup screen — not only in the help centre",
            "Measure by topic: tag support tickets for each step before and after its video ships, and let repeat questions commission the next help videos",
          ],
          video: {
            videoId: "2ZtQX_lXHOs",
            title: "Prim Automation — multi-step workflow walkthrough",
            subtitle: "One connected workflow taught in sequence: triggers, node connections, and execution logs.",
            category: "Onboarding walkthrough example",
            duration: "2:10",
            projectId: "prim-automation",
          },
        },
        {
          id: "onboarding-examples",
          heading: "What Good Looks Like: Depth Where the Workflow Demands It",
          body: [
            "Some workflows are genuinely longer. The Green Medicine platform tour runs 3:15 because patient management, prescription tracking, and compliance steps have to be shown in the real interface, in order, with zooms on the fields that matter. That is the help-centre end of the pathway: a user with a specific job will watch three focused minutes; a new signup will not watch a three-minute tour. Same production craft, different placement and promise — see the [Green Medicine case page](/work/green-medicine).",
            "When the pathway set is planned, the next question is library size: how many help videos a growing product actually needs, and how to batch and maintain them. That planning framework is covered in [How Many Videos Does a SaaS Help Centre Need?](/blog/how-many-videos-saas-help-centre-need); the length targets for each video type are already covered in [How Long Should a SaaS Onboarding Video Be?](/blog/how-long-should-saas-onboarding-video-be).",
          ],
          video: {
            videoId: "4E72rncOnBc",
            title: "Green Medicine — healthcare SaaS platform tour",
            subtitle: "Patient management, prescription tracking, and compliance workflows shown in the real interface.",
            category: "Help-centre depth example",
            duration: "3:15",
            projectId: "green-medicine",
          },
        },
        {
          id: "how-many-and-how-long",
          heading: "How Many Videos, and How Long Should They Be?",
          body: [
            "Most SaaS products should start with three to five videos: the path from signup to the first meaningful result, broken at its natural wins. Account setup, the core creation task, the first share or invite, and the first report or export cover the majority of early tickets for typical tools. Add videos only when a question repeats — the inbox, not enthusiasm, should commission new ones.",
            "On length, the honest answer is 'as long as the task takes, and not a second longer.' In practice that lands between one and three minutes for onboarding tasks. Welcome and orientation videos are the exception, not the model — keep them under a minute and point them at the first task video rather than touring the product. Our length guide, [How Long Should a SaaS Onboarding Video Be?](/blog/how-long-should-saas-onboarding-video-be), gives target runtimes by use case.",
          ],
          callout: {
            type: "stat",
            title: "The metric that proves it is working",
            text: "Tag support tickets by topic before and after each video ships. A working onboarding video shows up as a falling count in its own topic within a few weeks — measure that, not view counts, which reward curiosity rather than rescued users.",
          },
        },
        {
          id: "keeping-current",
          heading: "Keeping Videos Current Without Re-Recording Everything",
          body: [
            "The fear of re-recording is what stops most teams starting. Two production habits remove it. First, record in segments: keep each step of a task as a separate clip in the project file, so a changed screen means replacing one segment, not the whole video. Second, prefer zooms and highlights over pixel-perfect full-screen fidelity in fast-changing areas of the product — a slightly stylised view survives small UI changes that would date an exact capture.",
            "Pair those habits with the review trigger from practice nine and maintenance becomes an afternoon per release, not a project per quarter.",
            "If you want the set built for you, our [Screencast Video Production Service](/services/screencast-tutorials) produces task-based onboarding and help-center videos, and the comparison in [Screencast vs Animated Explainer: Help Center Guide](/blog/screencast-vs-animated-explainer-help-center) explains when screencasts beat animation for support content. A single 60-second screencast tutorial is $137 until 31 Dec 2026 (regular $195); the Launch + Onboarding package — 3 master videos plus 15 social files, 18 files in total — is $839 until 31 Dec 2026 (regular $1,199), delivered in 2–5 business days. Full formats and rates are on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "How many onboarding videos does a SaaS product need at launch?",
          a: "Start with three to five, covering the path from signup to the first real result: setup, the core task, the first collaboration or sharing step, and the first output. That small set answers most early support questions. Expand only when the same question repeats in your inbox — let ticket volume commission new videos.",
        },
        {
          q: "Should onboarding videos live in the app or in the help center?",
          a: "Both, because users hit the same confusion in both places. Embed each video at the relevant in-app moment (empty states, checklist steps) and in the help-center article that answers the same question. Same video, two doors — production cost stays flat while findability doubles.",
        },
        {
          q: "How often do onboarding videos need updating?",
          a: "Whenever a release changes a screen the video shows. Build a review trigger into your release process: if a touched screen appears in a video, that video gets checked the same week. Recording in replaceable segments keeps most updates to minutes of work instead of full re-records.",
        },
        {
          q: "What is the difference between a welcome, setup, and help video?",
          a: "A welcome video orients a new user and points at the first task, in under a minute. A setup video completes the configuration steps that block first use. A help video answers one repeat question, titled in the user's words, and lives in the help centre and at the in-app moment of confusion. Blurring the three jobs into one tour is the most common reason onboarding videos go unwatched.",
        },
        {
          q: "Do onboarding videos really reduce support tickets?",
          a: "They reduce the specific topics they cover, which is why they should be planned from ticket data and measured by topic. A video answering your most repeated question removes that question's volume; a generic product tour usually changes nothing. Track ticket counts by topic before and after each video to see the effect honestly.",
        },
      ],
    },
  },
  {
    slug: "what-is-an-explainer-video",
    title: "What Is an Explainer Video? Types, Length, Cost & Examples (2026 Guide)",
    headline: "The plain-English guide: what an explainer video is, the six types, how long it should run, what it costs, and examples from real produced work.",
    excerpt:
      "An explainer video is a short video, usually 60 to 90 seconds, that makes one product or idea simple. This guide covers the definition, the six main types, ideal length, honest 2026 costs, and examples from 33 real projects.",
    metaDescription:
      "What is an explainer video? Definition, 6 types, ideal length (60-90s), real 2026 costs, and examples from produced SaaS and app videos.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/M5CJdH4k8wU/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Explainer Video",
      "Video Production",
      "SaaS Explainer",
      "Motion Graphics",
      "Product Demo",
    ],
    content: {
      intro: [
        "An explainer video is a short video, usually 60 to 90 seconds, that explains what a product, service, or idea does, who it is for, and why it matters. It uses plain language, visuals, and voiceover to make one thing simple enough to grasp on the first watch, and it ends with one clear next step.",
        "The word explainer describes the video's job, not its look. It can be animated, a screen recording, live action, or a mix of styles. What makes it an explainer is that a stranger can watch it once and explain your offer back to you. If they cannot, the video did not do its job, however polished it looks.",
        "This guide covers the definition in full, the six main types and when each one fits, how long an explainer should run, what one costs in 2026, how one gets made, and examples drawn from real projects in our portfolio of 33 videos.",
      ],
      summaryBox: {
        headline: "Quick Summary: Explainer Videos in 30 Seconds",
        points: [
          "Definition: a 60 to 90 second video that explains one product or idea in plain language and ends with one next step",
          "Six types: 2D animation, motion graphics, whiteboard, live-action, screencast, and hybrid. Pick by what you are explaining, not by what looks fashionable",
          "Length: 60 seconds is about 140 to 150 spoken words; 90 seconds is about 225",
          "Cost: studios that publish prices charge around $2,000 for 60 seconds; our campaign packages start at $449, and a single 60-second explainer is $349",
          "One video, one message: explainers sell the outcome, demos show the interface. Do not mix the two jobs",
        ],
      },
      sections: [
        {
          id: "what-counts",
          heading: "What Counts as an Explainer Video (and What Does Not)",
          body: [
            "The label gets stretched to cover almost any marketing video, but a true explainer has one job: take a viewer from 'I don't get it' to 'I get it, and I want to know more' in under two minutes. A brand film builds emotion. A testimonial builds trust. A product demo shows the interface. An explainer closes the gap between a complex offer and a first-time viewer's understanding.",
            "The test is simple. Show the video to someone who has never heard of your product, then ask them what it does and who it is for. If they can answer in one sentence, the explainer worked. If they describe the animation style instead of the offer, it did not.",
            "That test also explains what an explainer is not. It is not a feature tour: listing everything the product does is a demo's job. It is not an ad: ads assume the viewer already understands the category and just needs a reason to act. And it is not a company introduction: the viewer does not need your founding story before they understand what you sell.",
          ],
        },
        {
          id: "types",
          heading: "The 6 Main Types of Explainer Video",
          body: [
            "Explainer video is a category, not a single format. The style should follow what you are explaining, not what looks fashionable. A software dashboard needs a different treatment from a physical product, and a training process needs a different one again.",
            "Most software explainers are motion graphics, screencast, or a hybrid of the two: animation carries the story, and real interface footage proves the product works. Our guide to [Animated Explainer Video Styles](/blog/animated-explainer-video-styles) breaks down the animated styles in more detail, with examples of each, and our [SaaS Animated Explainer Video Guide](/blog/saas-animated-explainer-video-guide) covers production, cost and placement for software teams specifically.",
          ],
          table: {
            headers: ["Type", "What it looks like", "Best for"],
            rows: [
              [
                "2D animation",
                "Illustrated characters and scenes, drawn and animated",
                "Brand and concept stories, SaaS, startups",
              ],
              [
                "Motion graphics",
                "Animated text, icons, shapes, and UI elements set to voiceover",
                "Data, software interfaces, statistics, product features",
              ],
              [
                "Whiteboard",
                "A hand drawing the explanation on a white surface as the narration runs",
                "Education, training, step-by-step processes",
              ],
              [
                "Live-action",
                "Real people and real locations, filmed with a camera",
                "Human stories, testimonials, physical products",
              ],
              [
                "Screencast",
                "The real product on screen, recorded and edited with zooms and narration",
                "Software tutorials, walkthroughs, onboarding",
              ],
              [
                "Hybrid",
                "Two or more of the above combined in one video",
                "Products that need both story and proof",
              ],
            ],
          },
        },
        {
          id: "length",
          heading: "How Long Should an Explainer Video Be?",
          body: [
            "60 to 90 seconds is the range almost every working explainer lands in. The arithmetic decides it: natural voiceover pace runs at roughly 130 to 150 words per minute, so 60 seconds gives you about 140 words and 90 seconds gives you about 225. That is enough for one problem, one solution, three proof moments, and one call to action. It is not enough for a feature list, which is the point.",
            "Shorter cuts have their place. A 15 to 30 second version works for paid ads and social posts, where the viewer did not ask for an explanation. Longer videos, two minutes and beyond, belong to demos and onboarding, where the viewer has already decided to learn. If your explainer needs more than 90 seconds, it usually needs two videos, not a longer one.",
          ],
          table: {
            headers: ["Length", "Word budget", "Best use"],
            rows: [
              ["30 seconds", "About 70 words", "Paid ads and social cuts"],
              ["60 seconds", "About 140 words", "Homepage explainers, the standard"],
              ["90 seconds", "About 225 words", "Complex products, sales pages"],
              ["2 minutes+", "300+ words", "Demos and onboarding, not explainers"],
            ],
          },
          callout: {
            type: "tip",
            title: "Write to the word budget, not the clock",
            text: "Draft the script first and count the words. If the script is over 170 words, the video will either run past 60 seconds or sound rushed. Cut setup and adjectives before you cut proof.",
          },
        },
        {
          id: "how-they-are-made",
          heading: "How an Explainer Video Gets Made",
          body: [
            "Every explainer follows the same chain, whether it costs $349 for a single video or $20,000. The difference between providers is how much care each step gets, not which steps exist.",
            "The script carries most of the result. A weak script with beautiful animation is still a weak video, which is why the script stage deserves more of your attention than any other step. If you would rather hand the whole chain over, our [Explainer Video Production Service](/services/explainer-video-production) runs from script to finished video in 48 to 72 hours.",
          ],
          listItems: [
            "1. Script: the words come first. A 60-second script is about 140 words in five blocks: hook, problem, demo beats, proof, and call to action. Our guide to [writing a SaaS demo video script](/blog/how-to-write-saas-demo-video-script) gives the full structure and a fill-in template.",
            "2. Storyboard: each script line gets a sketch of what appears on screen, so the story is approved before anything is animated or recorded.",
            "3. Production: animation is built, or the real product is captured in 4K, depending on the type. This is where style frames, motion, zooms, and cursor work happen.",
            "4. Voiceover and sound: studio narration is recorded to the locked script, then mixed with music and sound effects at levels that keep the words clear.",
            "5. Review and delivery: you review a first cut, request revisions, and receive the finished master files with full commercial rights.",
          ],
        },
        {
          id: "cost",
          heading: "What Does an Explainer Video Cost in 2026?",
          body: [
            "Prices vary widely because providers vary widely. Studios that publish fixed prices give the clearest picture: ExplainerCue, a studio that lists its rates openly, charges $1,000 for 30 seconds, $2,000 for 60 seconds, and $3,000 for 90 seconds. Wyzowl reports an industry average near $10,983, with a median near $5,400. Full-service agencies typically quote $5,000 to $25,000 for a 60 to 90 second animated explainer, and take four to eight weeks.",
            "Our campaign packages start at $449. A single 60-second explainer is $349 fixed, delivered in 48 to 72 hours, with studio voiceover, captions, two revision rounds, and full commercial rights. The difference is overhead: no account managers, no creative directors, no six-week pipeline. One specialist, direct, from script to finished video. This is our walkthrough-style explainer — screen capture with dynamic zooms and studio voiceover. Bespoke custom UI-motion explainers with vector UI reconstruction are a separate tier at $1,200–$1,800; see the [Pricing Page](/pricing) for all four tiers.",
            "What moves the price up anywhere is length, custom illustration, 3D work, and revision rounds. What moves it down is a clear script, a single decision-maker, and realistic expectations about revisions. Our full breakdown of [SaaS explainer video costs](/blog/saas-explainer-video-cost-2026) compares agency, marketplace, and specialist rates in detail, and every format we offer is listed on the [Pricing Page](/pricing).",
          ],
        },
        {
          id: "examples",
          heading: "Explainer Video Examples From Real Projects",
          body: [
            "Definitions only go so far. These four explainers from our portfolio show how the types above work on real products, each in a different style and each under two minutes.",
            "Notice what the four share: each one makes a single promise in its first five seconds, shows the product proving it, and ends with one next step. The styles differ; the structure does not.",
          ],
          listItems: [
            "Zestbrief, AI meeting summaries (0:39): a SaaS walkthrough showing automated transcription, AI executive summaries, and action items syncing to Slack and Notion. Watch it in the [Zestbrief case study](/work/zestbrief-ai-meeting-saas).",
            "Framer SaaS explainer (0:51): a motion graphics explainer with fluid UI choreography, animated feature cards, and 3D device framing. See the [Framer case study](/work/framer-saas-explainer).",
            "Internet Under the Sea (0:55): a technical explainer mapping transcontinental fiber-optic cables, deep-sea repeaters, and global internet latency. See the [Internet Under the Sea case study](/work/internet-under-the-sea-explainer).",
            "METRADE trading platform (1:50): a product explainer showing real-time market data charting, order placement, and portfolio analytics for active traders. See the [METRADE case study](/work/metrade-promo).",
          ],
          video: {
            videoId: "M5CJdH4k8wU",
            title: "Zestbrief — AI Meeting Summaries & Action Items SaaS Walkthrough",
            subtitle: "A 39-second SaaS walkthrough explainer, produced by EXPLAINERACE.",
            category: "SaaS Explainer",
            duration: "0:39",
            projectId: "zestbrief-ai-meeting-saas",
          },
        },
        {
          id: "when-to-use",
          heading: "When to Use an Explainer (and When to Use Something Else)",
          body: [
            "Use an explainer when the viewer does not yet understand your offer: your homepage, a landing page, a sales email, a pitch deck, or the first minute of a demo call. It is the video that earns the next click, not the video that closes the deal.",
            "Use a demo instead when the viewer already understands the category and wants to see the interface working. Use an ad when they understand the offer and need a reason to act now. Use a tutorial when they have already bought and need to complete a task. Our comparison of [product demo videos vs explainer videos](/blog/product-demo-video-vs-explainer-video) lays out the line between the two in detail.",
            "One practical rule: if your homepage video spends more than half its runtime inside the product interface, it is a demo wearing an explainer's title. Move the interface tour to a second video and let the explainer do the explaining.",
          ],
        },
        {
          id: "getting-one-made",
          heading: "Getting an Explainer Video Made",
          body: [
            "Before you commission one, have three things ready: access to the product (a staging account or a recorded walkthrough you can share), one sentence describing who the video is for, and the single action it should produce. The script, storyboard, and production can all be handled for you; those three inputs cannot be guessed.",
            "Our [Explainer Video Production Service](/services/explainer-video-production) produces 60-second explainers from $349 as a single video (campaign packages from $449), delivered in 48 to 72 hours with studio voiceover, captions, two revision rounds, and full commercial rights. Rates for every format are on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "How long should an explainer video be?",
          a: "60 to 90 seconds for most products. Natural voiceover pace runs at roughly 130 to 150 words per minute, so 60 seconds gives you about 140 words: enough for a hook, a problem, three proof moments, and one call to action. Shorter 15 to 30 second cuts work for ads; longer videos belong to demos and onboarding.",
        },
        {
          q: "How much does an explainer video cost?",
          a: "It depends on the provider. Studios that publish fixed prices, such as ExplainerCue at $2,000 for 60 seconds, sit in the middle of the market; full-service agencies typically quote $5,000 to $25,000. Our campaign packages start at $449; a single 60-second explainer is $349, delivered in 48 to 72 hours with studio voiceover, captions, two revision rounds, and full commercial rights.",
        },
        {
          q: "What is the difference between an explainer video and a product demo?",
          a: "An explainer sells the outcome in a short story for someone who does not yet understand the offer. A demo shows the actual interface working for someone who is already evaluating the product. Explainers come first in the funnel; demos come after. Mixing the two jobs in one video usually weakens both.",
        },
        {
          q: "What do I need before commissioning an explainer video?",
          a: "Three things: access to the product (a staging or demo account), one sentence saying who the video is for, and the single action it should produce. You do not need a finished script. We draft narration from your website, feature documentation, or a sandbox account.",
        },
      ],
    },
  },
  {
    slug: "60-second-product-demo-script-template",
    title: "The 60-Second Product Demo Script Template (Shot-by-Shot, With Timings)",
    headline:
      "A 60-second demo is about 140 words in seven scenes. This template gives you the timing, the words per scene, and a copy-paste skeleton — plus a worked example and the mistakes that sink most demos before recording starts.",
    excerpt:
      "A demo video is made or lost at the script stage, and 60 seconds gives you roughly 140 words. This template breaks the minute into seven timed scenes — hook, problem, solution, two walkthrough beats, proof, call to action — with a fill-in skeleton and a worked example you can adapt today.",
    metaDescription:
      "A 60-second product demo script template with shot-by-shot timings, word budgets, a fill-in skeleton and a worked example: hook to CTA in one minute.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "Production Guides",
    featuredImage: "https://img.youtube.com/vi/4XKq7qGnJus/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "Product Demo Script",
      "Demo Video Template",
      "SaaS Walkthrough",
      "Product Demo",
      "Video Script",
    ],
    content: {
      intro: [
        "A demo video is made or lost at the script stage. A 60-second demo gives you about 140 spoken words, and the order of those words matters more than their polish — the same 140 words in the wrong order produce a tour, while in the right order they produce a reason to buy.",
        "The structure below is the one used for short SaaS demos: seven scenes, each with a time slot, a word budget, and a single job. It is a template, not a formula — the specifics of your product fill the brackets, but the order stays the same.",
        "Copy the template, fill it in for your product, read it aloud against a timer, and you will have a recordable script before the end of the hour.",
      ],
      summaryBox: {
        headline: "Quick Summary: The 60-Second Demo Script",
        points: [
          "Budget: about 130–150 words for 60 seconds at a natural pace — write to the budget, then cut",
          "Seven scenes: hook (0–5s), problem (5–15s), solution (15–25s), walkthrough beats (25–50s), proof (50–55s), call to action (55–60s)",
          "One premise, one action: the whole video argues one sentence and asks for one thing",
          "Outcome before steps: show the result first, then the one or two actions that produced it",
          "Every line maps to a visible screen — if a sentence has nothing to show, it does not belong in the video",
        ],
      },
      sections: [
        {
          id: "word-budget",
          heading: "First, the Word Budget: 60 Seconds Is About 140 Words",
          body: [
            "Spoken English runs at roughly 130–150 words per minute, so duration dictates word count — never the reverse. A script that runs 200 words will not fit in 60 seconds; it will either run long or sound rushed, and both lose the viewer. Decide the length first, then write to its budget.",
            "Use this table when scoping any demo, not just the 60-second one. The scene count grows with length, but the per-scene job stays the same.",
          ],
          table: {
            headers: ["Video length", "Words (at ~140 wpm)", "Scenes", "Best for"],
            rows: [
              ["15 seconds", "~35", "2–3", "Social clips, feature teasers"],
              ["30 seconds", "~70", "4–5", "Landing page hero, paid ads"],
              ["60 seconds", "~140", "7", "Homepage demo, launch, email"],
              ["90 seconds", "~210", "7–8", "Full landing hero, sales follow-up"],
              ["2 minutes", "~280", "8–10", "YouTube walkthrough, feature deep-dive"],
            ],
          },
        },
        {
          id: "seven-scenes",
          heading: "The Template: Seven Scenes, Shot by Shot",
          body: [
            "Each scene below has one job. If a sentence does not do its scene's job, it belongs in a different scene — or a different video.",
          ],
          table: {
            headers: ["Scene", "Time", "On screen", "Voiceover"],
            rows: [
              ["1. Hook", "0:00–0:05", "The finished result, or the pain happening", "\"[Outcome] in [time or effort] — without [old painful step].\""],
              ["2. Problem", "0:05–0:15", "The messy status quo: spreadsheets, tabs, manual steps", "\"Today, [job] means [step 1], then [step 2] — and it still [painful outcome].\""],
              ["3. Solution", "0:15–0:25", "Clean product dashboard, calm and empty", "\"[Product] is a [category] that [core outcome] — in [timeframe].\""],
              ["4. Walkthrough beat 1", "0:25–0:40", "The first key action, end to end", "\"Connect [input], and [product] builds [artifact] automatically.\""],
              ["5. Walkthrough beat 2", "0:40–0:50", "The differentiating behaviour, live", "\"When [trigger], [product] [smart behaviour] — so you [benefit].\""],
              ["6. Proof", "0:50–0:55", "The proof itself: a number, a result, a quote", "\"Teams like [customer type] use it to [result].\""],
              ["7. Call to action", "0:55–1:00", "Logo and URL on a clean background", "\"Start free at [domain] — [one low-friction detail].\""],
            ],
          },
        },
        {
          id: "fill-in-skeleton",
          heading: "The Fill-In Skeleton (Copy This)",
          body: [
            "Copy this skeleton into a document and replace every bracket. It is deliberately plain — the polish comes from the specifics of your product, not from clever wording.",
            "HOOK: '[Outcome] in [time or effort] — without [old painful step].' PROBLEM: 'Today, [job] means [step 1], then [step 2], and it still [painful outcome].' SOLUTION: '[Product] is a [category] that [core outcome] in [timeframe].' WALKTHROUGH: 'Connect [input], and [product] builds [artifact] automatically. When [trigger], [product] [smart behaviour] — so you [benefit].' PROOF: 'Teams like [customer type] use it to [result].' CTA: 'Start free at [domain] — [one low-friction detail, e.g. no card required].'",
            "Written out, that skeleton lands at about 130–150 words. If your draft runs long, the problem scene is usually where the fat is; if it runs short, add a walkthrough beat rather than more setup.",
          ],
        },
        {
          id: "worked-example",
          heading: "Worked Example: A 60-Second Script, Filled In",
          body: [
            "Here is the skeleton filled in for a fictional product, Flowdesk, an invoice-approval tool for finance teams. Read it aloud — it runs just under a minute, and every line has a screen to match.",
            "'Your invoices are approved before lunch — without chasing anyone on Slack. Today, approval means exporting a spreadsheet, emailing it around, and waiting two days for a reply that still needs a follow-up. Flowdesk is an approval workspace that routes every invoice to the right person the moment it arrives. Connect your inbox, and Flowdesk builds the approval queue automatically. When an invoice stalls, it nudges the approver — so nothing waits on a forgotten email. Finance teams like yours use it to close the month two days early. Start free at flowdesk.example — no card required.'",
            "Notice what the example does not do: no company history, no feature list, no second call to action. The script's job is to make one viewer take one step, and everything that does not serve that job was cut before recording.",
          ],
          video: {
            videoId: "4XKq7qGnJus",
            title: "Introducing Superhuman",
            subtitle: "A 60-second demo that follows this exact structure:",
            category: "Product Demo",
            duration: "1:00",
          },
        },
        {
          id: "mistakes",
          heading: "Five Mistakes That Sink 60-Second Demos",
          body: [
            "Most 60-second demos fail in one of five ways, and all five are script problems — which means all five are free to fix before production starts.",
          ],
          listItems: [
            "The menu tour: scripting the interface in left-to-right order instead of in proof order — the viewer learns where things are and never learns why they matter",
            "The double opening: a logo sting plus an introduction plus a hook, spending fifteen seconds before the first useful sentence",
            "The feature list: naming what the product has instead of showing what it does for one viewer in one workflow",
            "The orphan CTA: ending on 'thanks for watching' instead of a single named action",
            "The two CTAs: 'start a trial or book a demo' splits the response in half — pick one and repeat it on the end card",
          ],
        },
        {
          id: "after-the-script",
          heading: "After the Script: From Page to Finished Video",
          body: [
            "Once the script is locked, it drives everything downstream: the storyboard, the capture list, the voiceover, and the edit. A timed script tied to visible screens also makes the production quote honest — the team knows exactly what to record. For a sense of what finished demos look like, see our [Top SaaS Product Walkthrough Examples](/blog/top-saas-product-walkthrough-examples), and the companion guide to [How to Write a SaaS Demo Video Script](/blog/how-to-write-saas-demo-video-script) covers the five-block version of the same structure.",
            "If you would rather hand the whole chain over, our [SaaS Walkthrough Video Service](/services/saas-walkthrough-video) works from script to finished video, and rates are on the [Pricing Page](/pricing) — campaign packages start at $449, and single 60-second videos are available from $195 for screencasts and $349 for walkthroughs. For the full market picture, our [SaaS explainer video cost guide](/blog/saas-explainer-video-cost-2026) compares agency rates ($5,000–$25,000+) with specialized solo creators ($200–$800).",
          ],
          callout: {
            type: "tip",
            title: "Read it aloud before you record",
            text: "A script that reads well on paper can still trip when spoken. Read every draft aloud against a timer: lines that tangle, sentences over fifteen words, and words nobody says out loud are all cuts waiting to happen.",
          },
        },
      ],
      faqs: [
        {
          q: "How many words should a 60-second product demo script be?",
          a: "About 130–150 words. Natural voiceover pace runs at roughly 130–150 words per minute, and leaving small pauses for on-screen action keeps the video from feeling rushed. If your script is over 170 words it will either run long or sound hurried — cut setup and adjectives first, never the proof or the call to action.",
        },
        {
          q: "Can I use this template for a 90-second demo?",
          a: "Yes — keep the same seven scenes and expand the walkthrough, not the opening. A 90-second version holds about 210 words, which buys you one more walkthrough beat or a longer proof scene. Never expand the hook or the problem: the first fifteen seconds do the same job at any length.",
        },
        {
          q: "Should the script include camera and zoom cues?",
          a: "Yes. Write the script as three columns — what you say, what is on screen, and when the camera moves — so every line has a screen to match. Mark the moment of proof in each scene: the number, the result, the one click that does the magic. Zooms tell the viewer where to look, and they belong in the script, not in the edit.",
        },
        {
          q: "What if my demo genuinely needs more than 60 seconds?",
          a: "Then it probably needs more than one video, not a longer one. Split by job: a 60-second homepage demo that sells the core outcome, then focused walkthroughs for each workflow. If a single video truly must run longer, keep the seven-scene structure and expand the walkthrough beats — the opening stays at fifteen seconds either way.",
        },
      ],
    },
  },
  {
    slug: "how-long-should-saas-onboarding-video-be",
    title: "How Long Should a SaaS Onboarding Video Be? A Length Guide by Use Case",
    headline:
      "It depends on the video's job. A welcome video earns 30–60 seconds, a first-win walkthrough earns 2–3 minutes, and a feature clip earns 30–90 seconds — here is the length for each use case, and how to tell when yours is too long.",
    excerpt:
      "Most onboarding videos are either too long to finish or too short to teach. This guide gives the length for each onboarding use case — welcome, first-win walkthrough, feature how-to, admin setup, and update clips — plus the completion and ticket signals that tell you when to cut or split.",
    metaDescription:
      "How long should a SaaS onboarding video be? Lengths by use case: welcome 30–60s, first-win walkthrough 2–3 min, feature clips 30–90s — plus how to fix length.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-23",
    readingTime: "8 min read",
    category: "Strategy",
    featuredImage: "https://img.youtube.com/vi/2LguCXv3IsY/maxresdefault.jpg",
    author: {
      name: "Ali",
      role: "Software Video Specialist & Founder of EXPLAINERACE",
      avatar: "https://img.youtube.com/vi/2ZtQX_lXHOs/hqdefault.jpg",
    },
    tags: [
      "SaaS Onboarding",
      "Onboarding Video Length",
      "User Activation",
      "Product Walkthrough",
      "Customer Support",
    ],
    content: {
      intro: [
        "Ask how long a SaaS onboarding video should be and you will get a confident number — usually someone else's number, for someone else's video. The honest answer is that length follows the job: a welcome video and a first-win walkthrough are different videos with different lengths, and judging one by the other's clock is how teams end up with a twelve-minute tour nobody finishes.",
        "The rule that replaces the single number is simple: as long as the task takes, and not a second longer. In practice that lands in a narrow band — most onboarding videos work between 30 seconds and 4 minutes — but where inside the band depends on what the video has to accomplish.",
        "Below is the length for each onboarding use case, why short videos finish more often, when longer is genuinely fine, and the two signals — completion and ticket volume — that tell you whether your length is right.",
      ],
      summaryBox: {
        headline: "Quick Summary: Onboarding Video Length by Use Case",
        points: [
          "Welcome and orientation: 30–60 seconds — one job, one next step, no tour",
          "First-win walkthrough: 2–3 minutes — the shortest path to the user's first real result",
          "Feature how-tos: 30–90 seconds each — one feature, one task, at the moment of use",
          "Admin and setup: 2–5 minutes — admins expect detail and will sit through it",
          "If a video runs past 5 minutes, it covers more than one task — split it, or chapter it",
        ],
      },
      sections: [
        {
          id: "short-answer",
          heading: "The Short Answer: Length Follows the Job",
          body: [
            "Start with the table, not a debate. Each row is one onboarding job, its working length, the word budget that length implies at a natural speaking pace of about 140 words per minute, and where the video should live.",
          ],
          table: {
            headers: ["Use case", "Length", "Word budget (~140 wpm)", "Where it lives"],
            rows: [
              ["Welcome / orientation", "30–60s", "75–140 words", "Welcome email, first-login screen"],
              ["First-win walkthrough", "2–3 min", "280–420 words", "Onboarding checklist, main empty state"],
              ["Feature how-to", "30–90s", "75–210 words", "Next to the feature, in its empty state"],
              ["Admin / setup", "2–5 min", "280–700 words", "Admin settings, setup guide"],
              ["Feature update clip", "45–90s", "105–210 words", "In-app prompt, changelog email"],
            ],
          },
        },
        {
          id: "why-short-wins",
          heading: "Why Short Wins: Completion Is the Metric",
          body: [
            "Length is not a style choice — it is a completion choice. Every extra minute is another chance for the viewer to leave, and new users leave easily: they are mid-task, not mid-entertainment. A video that is finished teaches; a video that is abandoned teaches nothing, however good its second half was.",
            "The best-known evidence comes from a study of 6.9 million video sessions on edX, where Guo, Kim and Rubin (2014) found learners watched only 2 to 3 minutes of each tutorial video on average, however long the video was. That was online course learners, not SaaS users — but the pattern holds wherever the viewer is trying to get something done rather than watch something: attention is spent on the task, and the video is a means to it, not the destination.",
          ],
        },
        {
          id: "length-by-use-case",
          heading: "Length by Use Case, in Detail",
          body: [
            "Each use case earns its length from what the viewer needs, not from what the product can show. The details matter more than the numbers.",
          ],
          listItems: [
            "Welcome (30–60s): confirm the decision to sign up, name the first thing to do, and point at the first-win video — if it runs past a minute it is doing the walkthrough's job",
            "First-win walkthrough (2–3 min): one workflow, one result, broken at visible wins — if it runs past three minutes, split at the point where the user gets a result they can see",
            "Feature how-to (30–90s): the single action, in context, at the moment the user meets the feature — longer than 90 seconds usually means the clip is explaining the feature instead of showing the action",
            "Admin / setup (2–5 min): the exception that proves the rule — admins are configuring, not exploring, and they expect detail; still chapter the video so each setting is findable",
            "Feature update (45–90s): what changed, who it affects, and where to find it — updates are announcements, not lessons, and should be watched in the time between two clicks",
          ],
        },
        {
          id: "when-longer-is-fine",
          heading: "When Longer Is Fine (and When to Split)",
          body: [
            "Longer is fine when the audience is committed and the content is genuinely one task. Admin setup, advanced workflows for power users, and migration guides all earn their minutes — the viewer has already decided the task matters, and they are watching to get it right, not to be persuaded.",
            "The test is the 5-minute rule: if a video runs past five minutes, it almost always covers more than one task. Split it into separate videos, or chapter it so each task is a labelled segment the viewer can jump to. A chaptered ten-minute video is really five two-minute videos sharing a file — and that is fine, as long as the viewer can find their task without watching the other four.",
          ],
        },
        {
          id: "measuring-length",
          heading: "How to Tell If Your Length Is Right",
          body: [
            "Length arguments are usually settled by taste. Settle yours with two numbers instead. First, completion rate per video: if viewers consistently drop at the same timestamp, the video is too long for its job — or the job changes at that timestamp and should be its own video. Second, ticket volume by topic: a working onboarding video shows up as a falling count in its own topic within a few weeks of shipping.",
            "Measure both before you re-record. A video with low completion and falling tickets is doing its job despite the drop-off; a video with high completion and flat tickets is entertaining the wrong people. Length is only a problem when it costs you either of those two outcomes.",
          ],
          callout: {
            type: "stat",
            title: "The signal that matters",
            text: "Tag support tickets by topic before and after each video ships. A video that answers its topic shows up as fewer tickets about that topic — measure that, not view counts, which reward curiosity rather than rescued users.",
          },
        },
        {
          id: "building-the-library",
          heading: "From One Video to a Length-Matched Library",
          body: [
            "Once lengths are set, the set builds itself: a welcome video, a first-win walkthrough, and a handful of feature clips for the tasks support hears about most. Add videos only when a question repeats — the inbox, not enthusiasm, should commission new ones. Our [SaaS Onboarding Videos: 9 Best Practices](/blog/saas-onboarding-video-best-practices) covers how to plan that set from support tickets and keep it current after releases, and the comparison in [Screencast vs Animated Explainer: Help Center Guide](/blog/screencast-vs-animated-explainer-help-center) explains when screencasts beat animation for support content.",
            "If you want the set built for you, our [Screencast Video Production Service](/services/screencast-tutorials) produces task-based onboarding and help-center videos — campaign packages start at $449, and single 60-second videos are available from $195. Formats and rates are on the [Pricing Page](/pricing).",
          ],
        },
      ],
      faqs: [
        {
          q: "What is the ideal length for a SaaS onboarding video?",
          a: "It depends on the video's job. A welcome video should run 30–60 seconds, a first-win walkthrough 2–3 minutes, and a feature how-to 30–90 seconds. The single number most teams can use as a default is 60–90 seconds per task video — short enough to finish, long enough to teach one thing properly.",
        },
        {
          q: "Is one long onboarding video better than several short ones?",
          a: "Almost never. Several short videos, one per task, get found, finished, and reused in ticket replies — a single long video gets abandoned partway and answers no specific question completely. The one exception is a chaptered admin or setup video, where the viewer expects detail and can jump to their section.",
        },
        {
          q: "How long should a welcome video be?",
          a: "30–60 seconds. A welcome video has one job: confirm the signup decision, name the first thing to do, and point at the first-win walkthrough. Anything past a minute means it is trying to do the walkthrough's job — cut the tour and let the next video do the teaching.",
        },
        {
          q: "What if a task genuinely takes ten minutes to explain?",
          a: "Then it is several tasks, not one video. Break it at the points where the user gets a visible win, and make each segment its own video of 2–3 minutes. If the segments must live together — for example, an admin setup — chapter the video with labelled segments so each task is findable without watching the rest.",
        },
      ],
    },
  },
];
