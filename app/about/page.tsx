import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About WorkflowTools.space",
  description: "What WorkflowTools.space publishes, who it is for, and how its browser tools and practical guides are maintained.",
  alternates: { canonical: absoluteUrl("/about") }
};

export default function AboutPage() {
  return (
    <section className="container max-w-3xl py-12">
      <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#16705a]">About the site</p>
      <h1 className="mt-3 text-4xl font-black">WorkflowTools.space</h1>
      <div className="prose mt-6">
        <p>
          WorkflowTools.space is a small library of browser-based utilities and practical guides for common digital work: preparing invoices, checking structured data, building campaign URLs, reviewing crawl files, comparing text, and similar tasks.
        </p>
        <p>
          The aim is not to turn every tiny calculation or generator into a long article. Core tool pages explain what the current implementation actually does, show useful examples, and state the limits that matter before you use an output elsewhere.
        </p>
        <h2>Who maintains it</h2>
        <p>
          Guides are published under <Link href="/authors/hamza-bouhouch">Hamza Bouhouch</Link>. The author profile and <Link href="/editorial-policy">Editorial Policy</Link> explain the publishing and correction process without claiming certifications, rankings, or results that cannot be verified.
        </p>
        <h2>What the tools are for</h2>
        <p>
          The utilities are designed to make a specific task easier to inspect and repeat. They are not substitutes for accounting, legal, security, tax, analytics, or platform-specific professional advice. When an output affects money, credentials, public URLs, customer communication, or production systems, review it in context before relying on it.
        </p>
        <h2>How current browser tools handle input</h2>
        <p>
          The current tool components perform their transformations and calculations in the browser rather than sending entered values to a WorkflowTools.space application API. The site itself can still load third-party services such as advertising when enabled, so browser and third-party network activity is a separate privacy consideration from the tool calculation itself.
        </p>
        <h2>Corrections and feedback</h2>
        <p>
          If a tool behaves differently from its documentation, a guide contains an error, or a link is broken, email <a href="mailto:contact@workflowtools.space">contact@workflowtools.space</a> with the affected page and a short description.
        </p>
      </div>
    </section>
  );
}
