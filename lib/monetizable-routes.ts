export const monetizableArticleSlugs = [
  "how-to-create-a-whatsapp-link-for-business",
  "how-to-make-an-invoice-online-for-free",
  "how-to-use-utm-links-to-track-campaigns",
  "how-to-format-and-validate-json-online",
  "how-to-write-better-ai-prompts",
  "robots-txt-vs-sitemap-what-is-the-difference",
  "how-to-generate-seo-friendly-slugs",
  "how-to-check-meta-title-and-description-length",
  "how-to-convert-csv-to-json",
  "how-to-use-a-password-generator-safely"
] as const;

export const monetizableToolSlugs = [
  "whatsapp-link-generator",
  "invoice-generator",
  "utm-builder",
  "json-formatter",
  "automation-roi-calculator",
  "robots-txt-generator",
  "xml-sitemap-generator",
  "qr-code-generator",
  "password-generator",
  "meta-tag-preview",
  "csv-to-json-converter",
  "text-diff-checker"
] as const;

export const monetizablePaths = new Set<string>([
  "/",
  ...monetizableArticleSlugs.map((slug) => `/blog/${slug}`),
  ...monetizableToolSlugs.map((slug) => `/tools/${slug}`)
]);
