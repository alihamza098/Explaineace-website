import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/siteConfig";
export const metadata: Metadata = { title: "Ali Hamza, Author and Founder of ExplainerAce", description: "Ali Hamza is the founder of ExplainerAce and author of its SaaS product video guides. Based in Multan, Pakistan, working remotely with software teams.", alternates: { canonical: "https://explainerace.com/author/ali-hamza" } };
export default function AuthorPage() {
  const posts = [...blogPosts].sort((a,b)=> b.publishedAt.localeCompare(a.publishedAt));
  const schema = {"@context":"https://schema.org","@type":"Person",name:"Ali Hamza",jobTitle:"Founder, ExplainerAce",url:"https://explainerace.com/author/ali-hamza",email:siteConfig.contactEmail,sameAs:[siteConfig.linkedin.profileUrl, siteConfig.linkedin.pageUrl]};
  return (<div className="pt-28 sm:pt-36 pb-24"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
  <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">Author</p>
  <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">Ali Hamza</h1>
  <div className="mt-6 space-y-4 text-slate-300 leading-relaxed">
    <p>Ali Hamza is the founder of ExplainerAce, a studio that makes explainer videos, product walkthroughs and screencast tutorials for SaaS and software teams. ExplainerAce was founded in 2022 and Ali is based in Multan, Punjab, Pakistan, working remotely with clients.</p>
    <p>Alongside ExplainerAce, Ali works as a Video Producer (contract, remote) at Genvorex AI, a role he started in January 2025. His work focuses on showing real software clearly: script structure, screen recording, UI zooms, captions and launch-ready cuts.</p>
    <p>Contact: <a className="underline" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> · <a className="underline" href={siteConfig.linkedin.profileUrl} target="_blank" rel="noopener noreferrer">LinkedIn profile</a> · <Link className="underline" href="/about">About ExplainerAce</Link></p>
  </div>
  <section className="mt-12 p-6 sm:p-8 rounded-2xl bg-surface-card border border-white/[0.08]">
    <h2 className="text-2xl font-bold text-white">Editorial standards</h2>
    <ul className="mt-4 space-y-2 text-slate-300 list-disc pl-5">
      <li>Guides are written from production experience and checked against primary sources where facts, prices or platform rules are cited.</li>
      <li>Changing prices and facts are dated. Sale prices show their end date.</li>
      <li>We do not invent client results, testimonials or statistics. Unverifiable outcome claims are removed, not published.</li>
      <li>Spec or concept videos are labelled as spec where we know that applies, rather than presented as client work.</li>
      <li>Corrections are welcome at {siteConfig.contactEmail}; articles show published and updated dates.</li>
    </ul>
  </section>
  <section className="mt-12">
    <h2 className="text-2xl font-bold text-white">Articles by Ali Hamza</h2>
    <ul className="mt-6 space-y-4">{posts.map(p=>(<li key={p.slug}><Link className="text-lg font-semibold text-white hover:underline" href={`/blog/${p.slug}`}>{p.title}</Link><p className="text-sm text-slate-400">Published {p.publishedAt} · Updated {p.updatedAt}</p></li>))}</ul>
  </section>
  </div></div>);
}
