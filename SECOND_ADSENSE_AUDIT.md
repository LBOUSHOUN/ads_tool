# Second AdSense Low-Value Content Audit

Updated: 2026-08-10

## Executive finding

The original recovery reduced indexable template articles, but the site still had three material risks: the remaining guides followed visibly similar article patterns, every utility was treated too similarly regardless of standalone value, and several tool implementations/documentation pairs were too shallow for a strict value review.

This pass addressed those risks at the content, product, discovery, and ad-loading layers.

## What changed

### Articles

- Replaced the remaining indexable article bodies with 10 independently structured practical guides in `lib/recovery-articles.ts`.
- Added topic-specific examples, code/configuration snippets, checklists, failure cases, privacy/security notes, and limitations where relevant.
- Removed mechanical FAQ/conclusion patterns and repeated boilerplate.
- Reading time is calculated from the current content instead of being manually repeated.
- Indexable articles no longer promote noindex utility pages.
- Removed the repeated generic hero image from visible article cards and article pages so every guide is not presented with the same visual template.
- Article and FAQ JSON-LD are emitted only for indexable articles; breadcrumbs remain available on legacy routes.

### Tool footprint

- Reduced the core indexed tool set to 12.
- Kept 9 narrow/common utilities functional but `noindex, follow`.
- Removed noindex utilities from primary discovery surfaces and related-tool recommendations.
- Added implementation-specific notes for every core tool, based on current source behavior rather than generic copy.
- Kept tool-specific audience, workflow, limitation, and privacy guidance.

### Functional improvements

- Automation ROI calculator now models saved hours, people affected, hourly value, monthly software cost, one-time setup cost, first-year net value, ROI, and setup-cost payback. Copy clarifies that released-time value is not guaranteed cash savings.
- Invoice generator now supports USD/EUR/GBP/MAD selection and a payment note while keeping totals explicit.
- JSON formatter clears stale output when input changes or parsing fails.
- CSV-to-JSON converter rejects duplicate headers rather than silently overwriting object properties.
- Password generator uses `crypto.getRandomValues`, rejection sampling, active-character-set guarantees, secure shuffling, and an explicitly approximate search-space estimate.
- Text diff checker caps very large inputs to protect browser responsiveness.
- XML sitemap generator removes duplicate URLs and reports that behavior.
- Robots.txt generator warns when a sitemap host differs from the intended site host.

### Trust and privacy

- Reworked About, Privacy Policy, Cookie Policy, Editorial Policy, Contact, and author messaging to match current behavior and avoid invented credentials, usage figures, guarantees, or unverifiable claims.
- Current browser-tool privacy wording distinguishes local tool processing from browser/device/extensions/network/third-party advertising behavior.
- AdSense publisher ID and `public/ads.txt` were preserved.

### Discovery and metadata

- Sitemap is derived only from `getIndexableTools()` and `getIndexableArticles()` plus 11 core/trust/navigation routes.
- All category archives are noindex and absent from sitemap/navigation.
- RSS uses only indexable articles.
- Root site positioning was narrowed to practical browser tools and workflow guides.
- Tool metadata scan found no duplicate tool titles or descriptions.
- Static internal-link validation found no missing route among 111 checked hardcoded internal links during this audit.

### Ad loading

- Added a route-aware AdSense loader.
- The direct-load allowlist contains the homepage, 12 core tool pages, and 10 current guide pages.
- Trust/navigation/noindex routes are outside that allowlist.
- No new ad units were added and the publisher identifier was not changed.

## Automated content safeguards

`npm run content:audit` now checks:

- duplicate SEO titles and descriptions among indexable articles
- duplicate introductions/final paragraphs
- duplicate long paragraphs and FAQ questions
- repeated heading patterns
- normalized 5-word-shingle body similarity
- missing author/dates/metadata
- weak indexable article structure
- duplicate slugs
- indexable/monetizable allowlist mismatches
- core tool page/canonical/structured-data requirements
- implementation notes for every indexable tool
- noindex metadata for excluded tools
- indexable tools or articles linking to excluded utilities/articles
- unexpected `fetch`, Axios, XMLHttpRequest, or `/api/` processing in current tool components
- category/sitemap recovery rules
- prominent-surface promotion of noindex pages
- ads.txt publisher-line integrity

## Current classification

- 10 indexable articles
- 27 noindex articles
- 12 indexable core tools
- 9 noindex utility routes
- 21 working utility routes retained in total
- 33 expected sitemap URLs

## Remaining non-code risk

No repository change can guarantee AdSense approval. Google can still evaluate the live deployment, crawl history, real user experience, traffic/content context, consent configuration, and account-level settings. The practical next step is a clean deployment followed by production verification and recrawling before requesting another review.
