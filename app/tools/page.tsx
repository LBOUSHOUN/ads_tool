import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { ToolsDirectory } from "@/components/ToolsDirectory";
import { breadcrumbSchema, faqPageSchema } from "@/lib/seo";
import { getIndexableTools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Browser-Based Workflow Tools",
  description: "Use focused browser tools for invoices, JSON, campaign URLs, crawl files, QR codes, passwords, data conversion, text comparison, and workflow estimates.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free Browser-Based Workflow Tools | WorkflowTools.space",
    description: "A practical library of focused utilities with examples, limitations, privacy notes, and review guidance.",
    url: "/tools"
  }
};

const faqs = [
  {
    question: "Are the tools free to use?",
    answer: "Yes. The core utilities in this library are available without a paid account."
  },
  {
    question: "Does the current tool logic send my input to an application API?",
    answer: "No. The current tool components use client-side browser logic and do not contain fetch or application API calls for processing the entered values. Device, browser, extension, and third-party advertising behavior are separate considerations."
  },
  {
    question: "Should I verify the output?",
    answer: "Yes. Review outputs that affect money, security, customer communication, production data, public URLs, crawl rules, or business decisions. Each core tool page documents its important limitations."
  }
];

export default function ToolsPage() {
  const coreTools = getIndexableTools();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Tools", url: "/tools" }])} />
      <JsonLd data={faqPageSchema(faqs)} />
      <section className="border-b border-[#dce5e0] bg-white">
        <div className="container py-12 lg:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }]} />
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px] md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Tools library</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-[#17211d] md:text-5xl">Focused browser utilities with documented limits</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5e6f68]">
                The core collection below contains utilities with a clear standalone task and enough documentation to explain the input,
                expected output, failure cases, and privacy boundary. Simpler helpers remain available separately when you only need a narrow one-step utility.
              </p>
            </div>
            <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-5 text-sm leading-6 text-[#40524c]">
              <strong>{coreTools.length} documented tools</strong> cover the current core tasks, each with examples, implementation notes, and limitations.
            </div>
          </div>
        </div>
      </section>

      <ToolsDirectory tools={coreTools} />

      <section className="container py-12">
        <div className="rounded-lg border border-[#dce5e0] bg-white p-6">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">Task documentation</p>
          <h2 className="mt-2 text-3xl font-black">Go beyond the button click</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              { href: "/blog/how-to-create-a-whatsapp-link-for-business", label: "Publish a WhatsApp link", copy: "Prepare the international number, encode a draft, and test the published destination." },
              { href: "/blog/how-to-use-utm-links-to-track-campaigns", label: "Build UTM links", copy: "Define naming conventions before creating campaign URLs and keep private data out of query parameters." },
              { href: "/blog/how-to-convert-csv-to-json", label: "Convert CSV safely", copy: "Handle headers, quoted commas, leading zeros, inconsistent rows, and downstream type conversion." }
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg border border-[#dce5e0] p-4 hover:border-[#16705a]">
                <h3 className="font-bold">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5e6f68]">{item.copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><FAQSection items={faqs} /></div>
    </>
  );
}
