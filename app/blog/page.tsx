import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { getIndexableArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Practical Guides",
  description: "Task-focused guides for browser tools, campaign links, invoices, JSON, technical SEO, password generation, and data conversion.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Practical Guides | WorkflowTools.space",
    description: "Independent how-to guides built around specific tools, inputs, failure cases, and review steps.",
    url: "/blog"
  }
};

export default function BlogPage() {
  const articles = getIndexableArticles();
  return (
    <section className="container py-12">
      <div className="grid gap-8 md:grid-cols-[1fr_320px] md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Reviewed guides</p>
          <h1 className="mt-2 text-4xl font-black">Practical guides for specific digital tasks</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[#5e6f68]">
            Each indexed guide is written around one concrete job: preparing an invoice, validating JSON, tagging a campaign URL,
            reviewing crawl files, converting data, or using a browser utility safely. Legacy template articles are not listed here.
          </p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-white p-5 text-sm leading-6 text-[#40524c]">
          <strong>{articles.length} current guides.</strong> They include task-specific examples, failure cases, limitations, and links to the relevant utility where useful.
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
