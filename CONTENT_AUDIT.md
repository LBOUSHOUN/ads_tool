# WorkflowTools.space Content Audit

Updated: 2026-08-10

Scores are an internal editorial triage aid, not a Google score. The key recovery rule is that only pages with a defensible standalone purpose remain in primary discovery.

## Core and trust routes

| URL | Status | Internal score | Current assessment |
|---|---|---:|---|
| `/` | INDEX + ad-script eligible | 9 | Focused entry point to the documented tool set and current guides; no legacy article promotion. |
| `/tools` | INDEX + no direct-load ad script | 9 | Directory contains only the 12 documented core tools and task-oriented guide links. |
| `/blog` | INDEX + no direct-load ad script | 9 | Lists only the 10 independently rewritten guides. |
| `/about` | INDEX + no direct-load ad script | 9 | Clear site purpose, maintenance ownership, tool boundary, and correction route. |
| `/contact` | INDEX + no direct-load ad script | 8 | Specific correction/bug/feedback contact route. |
| `/privacy-policy` | INDEX + no direct-load ad script | 9 | Separates browser tool processing from device/browser/third-party advertising behavior. |
| `/cookie-policy` | INDEX + no direct-load ad script | 9 | Matches current conditional AdSense behavior and tool-processing boundary. |
| `/editorial-policy` | INDEX + no direct-load ad script | 9 | Explains topic selection, implementation checks, AI assistance, updates, and corrections. |
| `/authors/hamza-bouhouch` | INDEX + no direct-load ad script | 9 | Named author/editor without invented credentials or experience claims. |
| `/terms` | INDEX + no direct-load ad script | 8 | Canonical general-use terms route. |
| `/disclaimer` | INDEX + no direct-load ad script | 8 | Relevant limitations for utility outputs and informational content. |

## 12 indexable core tools

| URL | Score | Why it remains in the core set |
|---|---:|---|
| `/tools/whatsapp-link-generator` | 9 | Specific number normalization, URL encoding, public-URL privacy, and no-auto-send behavior documented. |
| `/tools/invoice-generator` | 9 | Working multi-line invoice draft with currency, payment note, totals, print flow, and jurisdiction limits. |
| `/tools/utm-builder` | 9 | Existing query handling, UTM naming, public-query privacy, and attribution limitations documented. |
| `/tools/json-formatter` | 9 | Strict parse/format/minify behavior, stale-output protection, and syntax-vs-schema limits documented. |
| `/tools/automation-roi-calculator` | 9 | Actual first-year value/ROI/payback model with setup and recurring cost assumptions plus non-cash limitation. |
| `/tools/robots-txt-generator` | 9 | Rule generation, path handling, host context, cross-host sitemap warning, and access-control limitation. |
| `/tools/xml-sitemap-generator` | 9 | URL validation, deduplication, XML escaping, metadata options, and indexing limitation documented. |
| `/tools/qr-code-generator` | 9 | Working local QR image generation with final-size/testing and public-content limitations. |
| `/tools/password-generator` | 9 | Browser cryptography, rejection sampling, active-set guarantees, secure shuffle, and storage guidance. |
| `/tools/meta-tag-preview` | 9 | Meaning-first metadata review, live character feedback, preview limitations, and HTML escaping context. |
| `/tools/csv-to-json-converter` | 9 | Quoted-field parsing, optional headers, duplicate-header rejection, string preservation, and downstream checks. |
| `/tools/text-diff-checker` | 9 | Line-based LCS comparison, added/removed counts, 1,000-line guardrail, and reorder limitation. |

## 9 noindex utility routes

These utilities remain functional for direct/legacy access, but they are removed from the sitemap and primary discovery because the standalone task is too common/narrow for the current recovery footprint.

| URL | Status | Action |
|---|---|---|
| `/tools/seo-title-meta-generator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/email-subject-line-generator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/ai-prompt-generator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/slug-generator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/word-counter` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/case-converter` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/color-palette-generator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/base64-encoder-decoder` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |
| `/tools/percentage-calculator` | noindex, follow | Keep route working; do not promote from core discovery or ad-script allowlist. |

## 10 independently rewritten indexable guides

| URL | Score | Current value |
|---|---:|---|
| `/blog/how-to-create-a-whatsapp-link-for-business` | 9 | Independently structured practical guide; approximately 647 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-make-an-invoice-online-for-free` | 9 | Independently structured practical guide; approximately 599 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-use-utm-links-to-track-campaigns` | 9 | Independently structured practical guide; approximately 528 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-format-and-validate-json-online` | 9 | Independently structured practical guide; approximately 555 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-write-better-ai-prompts` | 9 | Independently structured practical guide; approximately 569 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/robots-txt-vs-sitemap-what-is-the-difference` | 9 | Independently structured practical guide; approximately 500 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-generate-seo-friendly-slugs` | 9 | Independently structured practical guide; approximately 491 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-check-meta-title-and-description-length` | 9 | Independently structured practical guide; approximately 515 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-convert-csv-to-json` | 9 | Independently structured practical guide; approximately 523 words of section/example content plus topic-specific metadata and internal links. |
| `/blog/how-to-use-a-password-generator-safely` | 9 | Independently structured practical guide; approximately 538 words of section/example content plus topic-specific metadata and internal links. |

## 27 noindex articles

The 25 legacy automation articles were built from a shared template and remain excluded. Two broad tool-list articles are also excluded because the task-specific guides provide a stronger recovery footprint.

| URL | Status | Reason |
|---|---|---|
| `/blog/what-is-ai-automation` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/workflow-automation-small-business-save-time` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/what-is-n8n-how-does-it-work` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/n8n-vs-zapier-beginners` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/best-ai-tools-small-business-automation` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/automate-repetitive-tasks-without-coding` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/what-is-a-workflow` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/chatgpt-productivity-daily-planning` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/beginner-guide-no-code-automation` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/automation-mistakes-beginners-avoid` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/plan-automation-workflow-before-building` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/ai-automation-for-freelancers` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/choose-right-automation-tool` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/email-automation-basics-small-businesses` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/ai-agents-business-automation` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/how-to-build-first-simple-automation-workflow` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/ai-automation-terms-beginners` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/best-no-code-automation-ideas-freelancers` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/automate-client-onboarding` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/how-to-automate-content-planning-without-losing-quality` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/what-are-ai-agents-beginner-guide` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/how-to-use-automation-without-hurting-customer-experience` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/zapier-alternatives-workflow-automation-beginners` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/document-automation-workflows` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/signs-business-ready-for-automation` | noindex, follow | Legacy shared-template article; independently rewrite before any future reindexing. |
| `/blog/best-free-online-tools-for-small-businesses` | noindex, follow | Broad list-style page; keep out of primary discovery until it has independently verified editorial value. |
| `/blog/free-tools-every-marketer-should-bookmark` | noindex, follow | Broad list-style page; keep out of primary discovery until it has independently verified editorial value. |

## Category archives

| URL pattern | Status | Assessment |
|---|---|---|
| `/category/ai-automation` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/workflow-automation` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/n8n-tutorials` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/no-code-automation` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/ai-tools` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/productivity` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |
| `/category/small-business-automation` | noindex, follow | Navigation-only topic grouping; excluded from sitemap and primary navigation. |

## Automated audit result

Current source result: **PASS** — 10 indexable articles, 27 noindex articles, 12 indexable core tools, 9 noindex utilities. The script also verifies duplicate-content, monetization allowlist, internal-link, tool implementation, noindex, sitemap, privacy-processing, and ads.txt invariants.
