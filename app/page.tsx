import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { JsonLd } from "@/components/JsonLd";
import { getFeaturedArticles, getIndexableArticles } from "@/lib/articles";
import { getIndexableTools } from "@/lib/tools";
import { websiteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Browser-Based Workflow Tools and Practical Guides",
  description: "Use focused browser tools for invoices, JSON, campaign links, SEO files, data conversion, passwords, QR codes, and workflow planning, with practical review guidance.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "WorkflowTools.space",
    description: "Focused browser utilities with task-specific examples, limits, and practical guides.",
    url: "/"
  }
};

export default function HomePage() {
  const featured = getFeaturedArticles();
  const articles = getIndexableArticles();
  const allCoreTools = getIndexableTools();
  const coreTools = allCoreTools.slice(0, 6);
  const startHere = [
    { href: "/blog/how-to-create-a-whatsapp-link-for-business", title: "Publish a customer contact link", copy: "Build, encode, test, and place a WhatsApp click-to-chat link without auto-sending a message." },
    { href: "/blog/how-to-use-utm-links-to-track-campaigns", title: "Tag a campaign consistently", copy: "Choose a naming convention before creating UTM-tagged links and keep private data out of URLs." },
    { href: "/blog/how-to-format-and-validate-json-online", title: "Debug a JSON payload", copy: "Separate syntax errors from schema problems and preserve the original data while troubleshooting." }
  ];

  return (
    <>
      <JsonLd data={websiteSchema()} />
      <section className="border-b border-[#dce5e0] bg-white">
        <div className="container grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Browser tools with practical documentation</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#17211d] md:text-6xl">
              Focused tools for everyday digital workflow tasks
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5e6f68]">
              WorkflowTools.space combines small browser utilities with clear guidance about inputs, outputs, limitations, and review.
              Use a tool for one defined task, then verify the result before it reaches a customer, production system, or public website.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tools" className="rounded-md bg-[#16705a] px-5 py-3 font-bold text-white">Browse Tools</Link>
              <Link href="/blog" className="rounded-md border border-[#16705a] px-5 py-3 font-bold text-[#0d4f42]">Read Practical Guides</Link>
            </div>
            <dl className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              <div><dt className="text-2xl font-black text-[#17211d]">{allCoreTools.length}</dt><dd className="text-sm leading-5 text-[#5e6f68]">documented core tools</dd></div>
              <div><dt className="text-2xl font-black text-[#17211d]">{articles.length}</dt><dd className="text-sm leading-5 text-[#5e6f68]">current practical guides</dd></div>
              <div><dt className="text-2xl font-black text-[#17211d]">Local</dt><dd className="text-sm leading-5 text-[#5e6f68]">processing for current tool logic</dd></div>
            </dl>
          </div>
          <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-6 shadow-soft">
            <h2 className="text-xl font-bold">How to use this site</h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-[#40524c]">
              <li><strong>Pick one task:</strong> avoid adding tools before the problem is clear.</li>
              <li><strong>Use safe input:</strong> prefer samples or anonymized data when sensitive records are not required.</li>
              <li><strong>Check the result:</strong> read the tool-specific limitations and inspect important output manually.</li>
              <li><strong>Keep a source of truth:</strong> store final business or production records in the system responsible for them.</li>
            </ul>
            <Link href="/editorial-policy" className="mt-6 inline-flex font-bold text-[#0d4f42]">How guides are reviewed</Link>
          </div>
        </div>
      </section>

      <section className="container py-14">
        <div className="flex items-end justify-between gap-5">
          <div><p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Core utilities</p><h2 className="mt-2 text-3xl font-black">Tools with a clear standalone job</h2></div>
          <Link href="/tools" className="hidden font-bold text-[#0d4f42] md:block">View the full library</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {coreTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="rounded-lg border border-[#dce5e0] bg-white p-5 hover:border-[#16705a]">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#16705a]">{tool.category}</p>
              <h3 className="mt-2 font-bold text-[#17211d]">{tool.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5e6f68]">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container">
          <div className="flex items-end justify-between gap-5">
            <div><p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Featured guides</p><h2 className="mt-2 text-3xl font-black">Read the process behind the output</h2></div>
            <Link href="/blog" className="hidden font-bold text-[#0d4f42] md:block">View all guides</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featured.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        </div>
      </section>

      <section className="container py-14">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Three useful starting points</p>
          <h2 className="mt-2 text-3xl font-black">Start from the task, not a generic category</h2>
          <p className="mt-4 leading-7 text-[#5e6f68]">These guides show the level of detail used for the current indexed content: concrete inputs, technical constraints, and a review step before publication or production use.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {startHere.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg border border-[#dce5e0] bg-white p-5 hover:border-[#16705a]">
              <h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#5e6f68]">{item.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div><p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Publishing standards</p><h2 className="mt-2 text-3xl font-black">Clear ownership and clear limits</h2></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Current indexed guides are independently structured around the task rather than generated from one shared article outline.",
              "Tool guidance states important limitations instead of promising rankings, revenue, security, or business outcomes.",
              "Privacy claims are limited to the current implementation: the live utilities use client-side logic and no application fetch calls for their input processing.",
              "The author, editorial process, correction address, privacy information, and site policies are published and linked from the site."
            ].map((item) => <p key={item} className="rounded-lg border border-[#dce5e0] p-4 text-sm leading-6 text-[#40524c]">{item}</p>)}
          </div>
        </div>
      </section>

      <div className="container"><NewsletterBox /></div>
    </>
  );
}
