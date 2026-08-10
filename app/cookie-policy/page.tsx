import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie information for WorkflowTools.space and third-party advertising that may load on selected content pages.",
  alternates: { canonical: absoluteUrl("/cookie-policy") }
};

export default function CookiePolicyPage() {
  return (
    <section className="container max-w-3xl py-12">
      <h1 className="text-4xl font-black">Cookie Policy</h1>
      <div className="prose mt-6">
        <p>This notice explains the cookie-related behavior described by the current WorkflowTools.space implementation. It is general information rather than legal advice.</p>
        <h2>Advertising</h2>
        <p>
          When the production AdSense publisher setting is enabled, selected content pages can load the Google AdSense script. Google and its advertising partners may use cookies or similar technologies for advertising, measurement, fraud prevention, and related purposes according to their own policies and the consent choices available to the visitor.
        </p>
        <h2>Tool calculations</h2>
        <p>
          The current browser tool components do not need a WorkflowTools.space application cookie to transform or calculate the values entered into the tool itself. Third-party scripts, browser features, and future site changes are separate from that processing path.
        </p>
        <h2>Your controls</h2>
        <p>
          Cookie controls depend on the visitor&apos;s browser, device, region, and any consent interface that is shown. Browser settings can also be used to inspect, block, or remove stored cookies, though blocking them can affect site or third-party features.
        </p>
        <p>For more context, read the <Link href="/privacy-policy">Privacy Policy</Link> or email <a href="mailto:contact@workflowtools.space">contact@workflowtools.space</a>.</p>
      </div>
    </section>
  );
}
