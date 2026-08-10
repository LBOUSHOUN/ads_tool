# Final Deployment and AdSense Readiness Checklist

Updated: 2026-08-10

## Before deployment

- [ ] Extract the final source ZIP into a clean project directory.
- [ ] Do not copy the old `.next` directory into the new deployment.
- [ ] Install dependencies on the target operating system (`npm install` or the deployment platform's normal clean install process).
- [ ] Run `npm run verify`.
- [ ] Do not deploy if content audit, lint, typecheck, or production build fails.
- [ ] Confirm `NEXT_PUBLIC_ADSENSE_CLIENT` is the correct production `ca-pub-...` value.
- [ ] Confirm `public/ads.txt` still contains the expected publisher line.

## After deployment

- [ ] Homepage loads without console/runtime errors.
- [ ] `/tools` shows the 12 documented core tools.
- [ ] `/blog` shows the 10 current practical guides.
- [ ] A core tool works on mobile and desktop.
- [ ] Invoice printing/saving flow is checked manually.
- [ ] JSON invalid-input behavior is checked manually.
- [ ] CSV duplicate-header error is checked manually.
- [ ] Password generation is checked in a supported secure browser context.
- [ ] `/sitemap.xml` contains only the intended indexable URLs.
- [ ] `/robots.txt` allows crawling and points to the production sitemap.
- [ ] `/ads.txt` is publicly reachable and unchanged.
- [ ] A legacy article shows `noindex, follow` in rendered metadata.
- [ ] A noindex utility shows `noindex, follow` in rendered metadata.
- [ ] No noindex article/tool appears in sitemap.
- [ ] Canonical URLs use `https://workflowtools.space`.
- [ ] Contact email link works.
- [ ] About, author, editorial, privacy, and cookie pages match the deployed behavior.

## AdSense account-side check

- [ ] If Auto Ads are enabled, use AdSense **Page exclusions** for pages/sections that should not receive Auto Ads, especially policy/trust/noindex routes. This complements the application's direct-route AdSense loader allowlist.
- [ ] Do not add extra ad units to thin/navigation/policy pages before the next review.

## Search recrawl

- [ ] Inspect the homepage in Google Search Console.
- [ ] Request indexing for the homepage and strongest changed core pages.
- [ ] Allow Google to recrawl the updated sitemap and changed content before requesting another AdSense review.

## Review request

- [ ] Only after the deployed site passes the checks above, use the AdSense confirmation that the reported issues were corrected and request a new site review.

AdSense approval is a Google decision; this checklist cannot guarantee acceptance.
