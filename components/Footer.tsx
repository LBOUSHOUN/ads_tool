import Link from "next/link";

const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["Disclaimer", "/disclaimer"],
  ["Editorial Policy", "/editorial-policy"],
  ["Author", "/authors/hamza-bouhouch"],
  ["Cookie Policy", "/cookie-policy"]
];

const coreTools = [
  ["JSON Formatter", "/tools/json-formatter"],
  ["Invoice Generator", "/tools/invoice-generator"],
  ["UTM Builder", "/tools/utm-builder"],
  ["CSV to JSON", "/tools/csv-to-json-converter"],
  ["Password Generator", "/tools/password-generator"]
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#dce5e0] bg-[#17211d] text-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <h2 className="text-xl font-bold">WorkflowTools.space</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#c8d6d0]">
            Browser-based utilities and practical guides for small business, marketing, SEO, developer, and productivity tasks.
          </p>
          <p className="mt-4 text-sm leading-6 text-[#c8d6d0]">
            Contact: <Link href="mailto:contact@workflowtools.space" className="font-bold text-white">contact@workflowtools.space</Link>
          </p>
        </div>
        <div>
          <h3 className="font-bold">Core tools</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#c8d6d0]">
            {coreTools.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">Practical guides</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#c8d6d0]">
            <li><Link href="/blog/how-to-create-a-whatsapp-link-for-business">WhatsApp link setup</Link></li>
            <li><Link href="/blog/how-to-use-utm-links-to-track-campaigns">UTM campaign links</Link></li>
            <li><Link href="/blog/how-to-format-and-validate-json-online">JSON validation</Link></li>
            <li><Link href="/blog/robots-txt-vs-sitemap-what-is-the-difference">Robots.txt vs sitemap</Link></li>
            <li><Link href="/blog">All guides</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold">Trust & policies</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#c8d6d0]">
            {legal.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs leading-5 text-[#c8d6d0]">
        Copyright {new Date().getFullYear()} WorkflowTools.space. Free utilities and educational content only.
      </div>
    </footer>
  );
}
