import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ToolGuideSections } from "@/components/ToolGuideSections";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { AutomationRoiCalculator } from "@/components/tools/AutomationRoiCalculator";
import { breadcrumbSchema, faqPageSchema } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";
import { absoluteUrl } from "@/lib/utils";

const tool = getToolBySlug("automation-roi-calculator")!;
const faqs = [
  { question: "How are monthly hours estimated?", answer: "The calculator multiplies weekly hours saved per person by the number of people and by 4.33 weeks per month." },
  { question: "What does first-year ROI mean here?", answer: "It compares the estimated first-year value of released time with the entered setup cost and recurring software cost. It is a planning model, not an accounting return." },
  { question: "Why can payback show 'No payback'?", answer: "If the estimated monthly time value does not exceed recurring software cost, the model has no positive monthly amount available to recover the setup cost." }
];

export const metadata: Metadata = {
  title: "Free Automation ROI and Savings Calculator",
  description: "Estimate released hours, monthly time value, first-year net value, ROI, and setup-cost payback for a proposed automation.",
  alternates: { canonical: absoluteUrl("/tools/automation-roi-calculator") },
  openGraph: { title: "Free Automation ROI and Savings Calculator", description: "Compare measured time savings with setup and recurring costs before automating a workflow.", url: absoluteUrl("/tools/automation-roi-calculator") }
};

export default function AutomationRoiCalculatorPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Tools", url: "/tools" }, { name: tool.title, url: `/tools/${tool.slug}` }])} />
      <JsonLd data={faqPageSchema(faqs)} />
      <ToolPageLayout tool={tool}>
        <AutomationRoiCalculator />
        <ToolGuideSections
          howToUse={[
            "Measure a repetitive task over several real examples and enter the weekly hours that could actually be released per person.",
            "Use a defensible hourly value for that task, not the highest billable rate in the organization.",
            "Enter the full monthly software cost and a one-time setup figure that includes implementation, testing, documentation, and training when relevant.",
            "Compare the first-year estimate with a small pilot and replace assumptions with observed numbers before committing to a larger rollout."
          ]}
          examples={[
            "A four-person operations team can model two hours released per person each week, then compare that time value with platform seats and setup work.",
            "A freelancer can include the hours spent building and documenting an onboarding automation instead of pretending setup is free.",
            "A manager can run a conservative and optimistic scenario to see which assumption changes the decision most."
          ]}
          mistakes={[
            "Treating every saved minute as cash that will appear in the bank account.",
            "Leaving implementation, testing, maintenance, or user training out of the cost side.",
            "Using an hourly value unrelated to the work being reduced.",
            "Scaling an estimate before measuring whether the automation actually reduces the manual task."
          ]}
          faqs={faqs}
          links={[
            { href: "/tools", label: "All core tools" },
            { href: "/tools/invoice-generator", label: "Invoice Generator" },
            { href: "/editorial-policy", label: "How examples are reviewed" }
          ]}
        />
      </ToolPageLayout>
    </>
  );
}
