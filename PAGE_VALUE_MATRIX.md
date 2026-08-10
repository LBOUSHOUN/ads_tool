# WorkflowTools.space Page Value Matrix

Updated: 2026-08-10

This matrix is intentionally conservative. Indexing and ad-script eligibility are limited to pages with the strongest standalone user value. No decision here guarantees Google AdSense approval.

## INDEX + AD-SCRIPT ELIGIBLE

### Homepage

- `/` — focused entry point to the documented tool set and current practical guides.

### 12 documented core tools

- `/tools/whatsapp-link-generator`
- `/tools/invoice-generator`
- `/tools/utm-builder`
- `/tools/json-formatter`
- `/tools/automation-roi-calculator`
- `/tools/robots-txt-generator`
- `/tools/xml-sitemap-generator`
- `/tools/qr-code-generator`
- `/tools/password-generator`
- `/tools/meta-tag-preview`
- `/tools/csv-to-json-converter`
- `/tools/text-diff-checker`

These pages remain indexed because each combines a working utility with implementation-specific notes, examples, limitations, privacy boundaries, and task guidance.

### 10 independently rewritten guides

- `/blog/how-to-create-a-whatsapp-link-for-business`
- `/blog/how-to-make-an-invoice-online-for-free`
- `/blog/how-to-use-utm-links-to-track-campaigns`
- `/blog/how-to-format-and-validate-json-online`
- `/blog/how-to-write-better-ai-prompts`
- `/blog/robots-txt-vs-sitemap-what-is-the-difference`
- `/blog/how-to-generate-seo-friendly-slugs`
- `/blog/how-to-check-meta-title-and-description-length`
- `/blog/how-to-convert-csv-to-json`
- `/blog/how-to-use-a-password-generator-safely`

The current AdSense loader allowlist matches these 22 detail pages plus the homepage.

## INDEX + NO AD-SCRIPT ON DIRECT LOAD

These pages are useful for navigation, ownership, transparency, or policy information but are not treated as primary ad inventory by the application:

- `/tools`
- `/blog`
- `/about`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/disclaimer`
- `/editorial-policy`
- `/cookie-policy`
- `/authors/hamza-bouhouch`

## NOINDEX + NO AD-SCRIPT ON DIRECT LOAD

### 9 smaller utility routes retained for old bookmarks/direct access

- `/tools/seo-title-meta-generator`
- `/tools/email-subject-line-generator`
- `/tools/ai-prompt-generator`
- `/tools/slug-generator`
- `/tools/word-counter`
- `/tools/case-converter`
- `/tools/color-palette-generator`
- `/tools/base64-encoder-decoder`
- `/tools/percentage-calculator`

They remain functional but are not present in the sitemap, homepage, tools hub, header, footer, related-tool recommendations, or indexable-article tool links.

### 27 legacy/broad article routes

The 25 original shared-template automation articles and two broad listicles remain `noindex, follow`. They are excluded from the sitemap, RSS feed, homepage, blog hub, author listing, related-article output, and primary navigation.

### Category archives

All `/category/[slug]` archives are `noindex, follow` and excluded from the sitemap and primary navigation. They remain as topic grouping routes for old/internal URLs.

## Sitemap footprint

Expected canonical sitemap count from source:

- 11 core/trust/navigation routes
- 12 core tools
- 10 practical guides
- **33 total URLs**

No noindex utility, noindex article, category archive, or redirect is intentionally added to the sitemap.

## Auto Ads note

The code avoids rendering the AdSense script on direct loads of routes outside the allowlist. If Auto Ads are enabled in the AdSense account, configure AdSense page exclusions for routes that should never receive Auto Ads as an additional production-side safeguard, especially trust pages and noindex routes.
