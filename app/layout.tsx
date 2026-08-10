import type { Metadata } from "next";
import { AdSenseLoader } from "@/components/AdSenseLoader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/lib/seo";
import "./globals.css";

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

export const metadata: Metadata = {
  metadataBase: new URL("https://workflowtools.space"),
  title: {
    default: "WorkflowTools.space | Practical Browser Tools & Workflow Guides",
    template: "%s | WorkflowTools.space"
  },
  description:
    "Practical browser tools for data, campaigns, invoices, crawl files, security, and workflow planning, with task-specific guides and documented limitations.",
  openGraph: {
    siteName: "WorkflowTools.space",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image"
  },
  alternates: {
    canonical: "/"
  },
  other: adsenseClient
    ? {
        "google-adsense-account": adsenseClient
      }
    : undefined
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {adsenseClient ? <AdSenseLoader client={adsenseClient} /> : null}
        <JsonLd data={organizationSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
