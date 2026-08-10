import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for WorkflowTools.space, including browser tool processing, contact email, and third-party advertising.",
  alternates: { canonical: absoluteUrl("/privacy-policy") }
};

export default function PrivacyPolicyPage() {
  return (
    <section className="container max-w-3xl py-12">
      <h1 className="text-4xl font-black">Privacy Policy</h1>
      <div className="prose mt-6">
        <p>WorkflowTools.space provides browser utilities and educational content. This page describes the privacy boundary visible in the current site implementation; it is not legal advice.</p>
        <h2>Tool inputs</h2>
        <p>
          The current tool components perform their calculations, formatting, encoding, generation, previews, and text transformations in the visitor&apos;s browser. They do not use a WorkflowTools.space application API or fetch request to process the values entered into those tool interfaces.
        </p>
        <p>
          That does not make a browser session private from the device, browser, extensions, operating system, network, or third-party services loaded by the page. Avoid entering passwords you intend to keep, API keys, private customer records, regulated personal data, or other confidential material into an online utility unless you have evaluated the full environment.
        </p>
        <h2>Contact messages</h2>
        <p>
          If you email <a href="mailto:contact@workflowtools.space">contact@workflowtools.space</a>, the message and any information you include are received through the email service used for that address. Send only the information needed to explain the correction, question, or bug report.
        </p>
        <h2>Advertising and third parties</h2>
        <p>
          The production site can load Google AdSense on selected content pages when a publisher client setting is enabled. Google and its advertising partners may use cookies or similar technologies and process technical information according to their own policies and the consent choices available to a visitor. Tool processing and third-party advertising are separate parts of the page.
        </p>
        <p>See the <Link href="/cookie-policy">Cookie Policy</Link> for the related cookie notice.</p>
        <h2>Questions</h2>
        <p>Contact <a href="mailto:contact@workflowtools.space">contact@workflowtools.space</a> with privacy questions or to report documentation that does not match current site behavior.</p>
      </div>
    </section>
  );
}
