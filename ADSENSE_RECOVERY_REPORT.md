# WorkflowTools.space AdSense Recovery Report

Final recovery pass date: 2026-08-10

## Scope

The site had repeated AdSense rejections for low-value content. This recovery pass was designed to reduce mass-template signals, shrink the searchable footprint to defensible pages, improve actual tool behavior, make privacy/trust claims match source code, and avoid treating every route as ad inventory.

This report documents repository changes only. It does not guarantee AdSense approval.

## Final content footprint

- **10 indexable practical guides** — independently rewritten and structurally distinct.
- **27 noindex articles** — 25 legacy shared-template articles plus two broad listicles.
- **12 indexable core tools** — working tools with implementation-specific documentation.
- **9 noindex utilities** — still functional for direct/legacy access, but removed from primary discovery surfaces.
- **33 expected sitemap URLs** — 11 core/trust/navigation pages + 12 tools + 10 guides.

See `PAGE_VALUE_MATRIX.md` for the route-by-route classification.

## Major editorial changes

- Replaced the current indexable article set with topic-specific guides in `lib/recovery-articles.ts`.
- Removed repeated generic article hero imagery from visible listing/detail presentation.
- Removed repeated boilerplate and mechanical FAQ/conclusion structures.
- Added code snippets, examples, failure cases, decision checks, privacy notes, and implementation details where they genuinely fit the subject.
- Article reading time is calculated from content.
- Noindex articles are excluded from sitemap, RSS, homepage, blog hub, author listing, and related-article output.
- Indexable articles no longer promote noindex utilities.

## Tool improvements

All 12 core tools include implementation-specific notes tied to current code. In addition:

- ROI calculator: real first-year ROI/payback model and clearer limitations.
- Invoice generator: currency selection, payment note, and aligned documentation.
- JSON formatter: stale-output protection after changed/invalid input.
- CSV-to-JSON: duplicate-header error handling.
- Password generator: browser cryptography, rejection sampling, guaranteed active-set inclusion, secure shuffle, and approximate search-space estimate.
- Text diff: 1,000-line per-side guardrail.
- XML sitemap: URL deduplication feedback.
- Robots.txt: host-context/cross-host sitemap warning.

No current tool component contains application `fetch`, Axios, XMLHttpRequest, or `/api/` processing according to the content audit scan.

## Trust and policy pages

Updated or verified:

- `/about`
- `/authors/hamza-bouhouch`
- `/editorial-policy`
- `/contact`
- `/privacy-policy`
- `/cookie-policy`
- `/terms`
- `/disclaimer`

The copy avoids invented credentials, audience counts, testimonials, rankings, revenue claims, guarantees, and fake testing statements.

## Search/discovery cleanup

- All categories: `noindex, follow` and excluded from sitemap/navigation.
- All 9 excluded utilities: `noindex, follow`, absent from sitemap and primary discovery.
- All 27 excluded articles: `noindex, follow`, absent from sitemap/RSS/primary discovery.
- Related tools are selected only from the core indexable tool set.
- Sitemap uses the production `https://workflowtools.space` canonical base.
- Robots.txt allows crawling and advertises the sitemap so crawlers can observe noindex directives.
- Static internal-link QA found 0 missing destinations among 111 checked hardcoded internal links.

## AdSense implementation

- Existing publisher line preserved in `public/ads.txt`:
  `google.com, pub-8505444807913553, DIRECT, f08c47fec0942fa0`
- Existing environment-driven AdSense client handling preserved; `.env.example` now correctly states that the production client must be set when connecting the site for review or serving ads.
- No new ad units were added.
- Added a direct-route allowlist so the AdSense script is not rendered when a visitor initially loads trust/navigation/noindex routes.
- For Auto Ads, use AdSense account page exclusions as an additional production safeguard for routes that should never receive Auto Ads.

## Automated validation results in this workspace

- `npm run content:audit` — **PASS**
- `npm run typecheck` — **PASS**
- `npm run lint` — **PASS, zero warnings**
- Static internal-link check — **PASS, 111 links checked, 0 missing destinations**
- Tool metadata quick scan — **PASS, 21/21 pages had title + description; no exact duplicate tool title/description found**
- Claim-language scan — no invented popularity/certification/ranking claims found in current core content.

### Production build limitation in this Linux workspace

A Next.js production build was attempted with the uploaded Next.js 15.5.20 dependency tree. Source validation completed before the native compiler step, but Next.js needed `@next/swc-linux-x64-gnu@15.5.20`. The sandbox package gateway returned HTTP 404 for that platform package, so a Linux production build could not finish here.

This is an environment/dependency-fetch limitation rather than a TypeScript or ESLint failure. The project came from Windows/Laragon and includes the Windows SWC binary. Run the final build on the actual deployment/Windows machine after installing dependencies.

## New verification command

`npm run verify`

Runs:

1. `npm run content:audit`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run build`

The deployment copy should not be published if this command fails on the target machine.

## Final manual deployment checks

1. Install dependencies cleanly on the target platform.
2. Run `npm run verify`.
3. Deploy the production build.
4. Open `/robots.txt`, `/sitemap.xml`, `/ads.txt`, `/`, `/tools`, `/blog`, at least two core tools, at least two current guides, and representative noindex routes.
5. Confirm noindex meta is visible on excluded routes and those URLs are absent from sitemap.
6. Confirm the production AdSense client environment variable contains the correct `ca-pub-...` value.
7. If Auto Ads are enabled, configure AdSense page exclusions for routes that should not receive them.
8. Use Search Console to request recrawling of the homepage and the strongest changed pages after deployment.
9. Request another AdSense review only after the live version contains these changes.
