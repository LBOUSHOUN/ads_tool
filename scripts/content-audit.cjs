/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
require.extensions[".ts"] = function loadTypeScript(module, filename) {
  let source = fs.readFileSync(filename, "utf8");
  source = source.replace(/from\s+["']@\/(.*?)["']/g, (_, target) => `from "${path.join(root, target).replace(/\\/g, "/")}"`);
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true }
  }).outputText;
  module._compile(output, filename);
};

const { articles } = require(path.join(root, "lib", "articles.ts"));
const { plannedTools } = require(path.join(root, "lib", "tools.ts"));
const { toolPublisherContent } = require(path.join(root, "lib", "tool-publisher-content.ts"));
const { toolImplementationNotes } = require(path.join(root, "lib", "tool-implementation-notes.ts"));
const { monetizableArticleSlugs, monetizableToolSlugs } = require(path.join(root, "lib", "monetizable-routes.ts"));

const failures = [];
const warnings = [];
const indexable = articles.filter((article) => article.indexable !== false);
const excluded = articles.filter((article) => article.indexable === false);
const liveTools = plannedTools.filter((tool) => tool.isLive);
const indexableTools = liveTools.filter((tool) => tool.indexable !== false);
const noindexTools = liveTools.filter((tool) => tool.indexable === false);

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function articleText(article) {
  return article.sections.flatMap((section) => [
    section.heading,
    ...section.body,
    ...(section.bullets ?? []),
    section.codeBlock ?? "",
    section.callout?.label ?? "",
    section.callout?.text ?? "",
    ...(section.subSections ?? []).flatMap((sub) => [
      sub.heading,
      ...sub.body,
      ...(sub.bullets ?? []),
      sub.codeBlock ?? ""
    ])
  ]).join(" ");
}

function duplicates(items, value, label) {
  const seen = new Map();
  for (const item of items) {
    const key = normalize(value(item) || "");
    if (!key) continue;
    if (seen.has(key)) failures.push(`${label}: ${item.slug} duplicates ${seen.get(key)}`);
    else seen.set(key, item.slug);
  }
}

function shingles(text, size = 5) {
  const words = normalize(text).split(" ").filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - size; i += 1) set.add(words.slice(i, i + size).join(" "));
  return set;
}

function jaccard(a, b) {
  let intersection = 0;
  for (const item of a) if (b.has(item)) intersection += 1;
  const union = a.size + b.size - intersection;
  return union ? intersection / union : 0;
}

function setDifference(a, b) {
  return [...a].filter((value) => !b.has(value));
}

duplicates(indexable, (a) => a.seoTitle, "Duplicate SEO title");
duplicates(indexable, (a) => a.metaDescription, "Duplicate meta description");
duplicates(indexable, (a) => a.sections[0]?.body[0], "Duplicate introduction");
duplicates(indexable, (a) => a.sections.at(-1)?.body.at(-1), "Duplicate final paragraph");

const paragraphs = new Map();
const faqQuestions = new Map();
const headingUse = new Map();
const articleShingles = new Map();

for (const article of indexable) {
  const text = articleText(article);
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 500) failures.push(`Weak indexable article: ${article.slug} has approximately ${words} words of substantive article content`);
  if (article.sections.length < 5) failures.push(`Weak structure: ${article.slug} has fewer than five task-specific sections`);
  if (!article.author) failures.push(`Missing author: ${article.slug}`);
  if (!article.publishedDate || !article.updatedDate) failures.push(`Missing publication dates: ${article.slug}`);
  if (!article.seoTitle || !article.metaDescription) failures.push(`Missing metadata: ${article.slug}`);
  if (!article.description || article.description === article.metaDescription) warnings.push(`Article summary should be independently reviewed: ${article.slug}`);

  articleShingles.set(article.slug, shingles(text));
  for (const section of article.sections) {
    const heading = normalize(section.heading);
    if (!headingUse.has(heading)) headingUse.set(heading, []);
    headingUse.get(heading).push(article.slug);
    for (const paragraph of section.body) {
      const normalized = normalize(paragraph);
      if (normalized.length < 100) continue;
      if (paragraphs.has(normalized)) failures.push(`Duplicate paragraph: ${article.slug} duplicates ${paragraphs.get(normalized)}`);
      else paragraphs.set(normalized, article.slug);
    }
  }
  for (const faq of article.faq) {
    const question = normalize(faq.question);
    if (faqQuestions.has(question)) failures.push(`Duplicate FAQ: ${article.slug} duplicates ${faqQuestions.get(question)}`);
    else faqQuestions.set(question, article.slug);
  }

  for (const link of article.toolLinks ?? []) {
    const match = link.href.match(/^\/tools\/([^/?#]+)/);
    if (!match) continue;
    const target = liveTools.find((tool) => tool.slug === match[1]);
    if (target && target.indexable === false) failures.push(`Indexable article ${article.slug} promotes noindex utility ${target.slug}`);
  }
}

for (const [heading, slugs] of headingUse) {
  if (slugs.length >= 4) failures.push(`Repeated article heading pattern: "${heading}" appears in ${slugs.join(", ")}`);
}

for (let i = 0; i < indexable.length; i += 1) {
  for (let j = i + 1; j < indexable.length; j += 1) {
    const left = indexable[i];
    const right = indexable[j];
    const score = jaccard(articleShingles.get(left.slug), articleShingles.get(right.slug));
    if (score >= 0.28) failures.push(`High article body similarity (${score.toFixed(2)}): ${left.slug} vs ${right.slug}`);
    else if (score >= 0.18) warnings.push(`Moderate article similarity (${score.toFixed(2)}): ${left.slug} vs ${right.slug}`);
  }
}

const articleSlugs = new Set();
for (const article of articles) {
  if (articleSlugs.has(article.slug)) failures.push(`Duplicate article slug/structured-data identity: ${article.slug}`);
  articleSlugs.add(article.slug);
}

const indexableArticleSlugs = new Set(indexable.map((article) => article.slug));
const monetizableArticleSet = new Set(monetizableArticleSlugs);
const missingMonetizableArticles = setDifference(indexableArticleSlugs, monetizableArticleSet);
const extraMonetizableArticles = setDifference(monetizableArticleSet, indexableArticleSlugs);
if (missingMonetizableArticles.length) failures.push(`Indexable articles missing from monetizable allowlist: ${missingMonetizableArticles.join(", ")}`);
if (extraMonetizableArticles.length) failures.push(`Non-indexable/unknown articles in monetizable allowlist: ${extraMonetizableArticles.join(", ")}`);

const indexableToolSlugs = new Set(indexableTools.map((tool) => tool.slug));
const monetizableToolSet = new Set(monetizableToolSlugs);
const missingMonetizableTools = setDifference(indexableToolSlugs, monetizableToolSet);
const extraMonetizableTools = setDifference(monetizableToolSet, indexableToolSlugs);
if (missingMonetizableTools.length) failures.push(`Indexable tools missing from monetizable allowlist: ${missingMonetizableTools.join(", ")}`);
if (extraMonetizableTools.length) failures.push(`Non-indexable/unknown tools in monetizable allowlist: ${extraMonetizableTools.join(", ")}`);

for (const tool of liveTools) {
  const page = path.join(root, "app", "tools", tool.slug, "page.tsx");
  if (!fs.existsSync(page)) {
    failures.push(`Live tool missing page: ${tool.slug}`);
    continue;
  }
  const source = fs.readFileSync(page, "utf8");
  if (!source.includes("alternates") || !source.includes("canonical")) failures.push(`Tool missing canonical metadata: ${tool.slug}`);
  if (!source.includes("faqPageSchema") || !source.includes("breadcrumbSchema")) failures.push(`Tool missing structured data: ${tool.slug}`);
  if (tool.indexable === false && !source.includes("robots: { index: false, follow: true }")) failures.push(`Noindex tool missing robots metadata: ${tool.slug}`);
  if (!toolPublisherContent[tool.slug]) failures.push(`Tool missing publisher guidance: ${tool.slug}`);
  if (tool.indexable !== false && !toolImplementationNotes[tool.slug]) failures.push(`Indexable tool missing implementation-specific notes: ${tool.slug}`);

  if (tool.indexable !== false) {
    for (const match of source.matchAll(/href:\s*["']\/(blog|tools)\/([^"']+)/g)) {
      const [, type, slug] = match;
      if (type === "blog") {
        const target = articles.find((article) => article.slug === slug);
        if (target && target.indexable === false) failures.push(`Indexable tool ${tool.slug} links to noindex legacy article ${slug}`);
      } else {
        const target = liveTools.find((item) => item.slug === slug);
        if (target && target.indexable === false) failures.push(`Indexable tool ${tool.slug} links to noindex utility ${slug}`);
      }
    }
  }
}

const toolComponentDir = path.join(root, "components", "tools");
for (const file of fs.readdirSync(toolComponentDir).filter((name) => name.endsWith(".tsx"))) {
  const source = fs.readFileSync(path.join(toolComponentDir, file), "utf8");
  if (/\bfetch\s*\(|axios\.|XMLHttpRequest|\/api\//.test(source)) failures.push(`Unexpected network-processing call in tool component: ${file}`);
}

const categoryPage = fs.readFileSync(path.join(root, "app", "category", "[slug]", "page.tsx"), "utf8");
if (!categoryPage.includes("robots: { index: false, follow: true }")) failures.push("Category archives should remain noindex during recovery");
const sitemapSource = fs.readFileSync(path.join(root, "app", "sitemap.ts"), "utf8");
if (sitemapSource.includes("/category/")) failures.push("Category archives appear in sitemap source");
if (!sitemapSource.includes("getIndexableArticles") || !sitemapSource.includes("getIndexableTools")) failures.push("Sitemap is not built from indexable article/tool sets");

const layoutSource = fs.readFileSync(path.join(root, "app", "layout.tsx"), "utf8");
const adLoaderSource = fs.readFileSync(path.join(root, "components", "AdSenseLoader.tsx"), "utf8");
if (!layoutSource.includes("AdSenseLoader")) failures.push("Root layout is not using the route-aware AdSense loader");
if (!adLoaderSource.includes("monetizablePaths.has(pathname)")) failures.push("AdSense loader is not restricted by page-value allowlist");

const prominentFiles = ["app/page.tsx", "app/tools/page.tsx", "components/Header.tsx", "components/Footer.tsx", "app/blog/page.tsx"];
for (const relative of prominentFiles) {
  const source = fs.readFileSync(path.join(root, relative), "utf8");
  for (const tool of noindexTools) if (source.includes(`/tools/${tool.slug}`)) failures.push(`Prominent file ${relative} promotes noindex tool ${tool.slug}`);
  for (const article of excluded) if (source.includes(`/blog/${article.slug}`)) failures.push(`Prominent file ${relative} promotes noindex article ${article.slug}`);
  if (source.includes("/category/")) failures.push(`Prominent file ${relative} links to noindex category archives`);
}

const adsTxt = fs.readFileSync(path.join(root, "public", "ads.txt"), "utf8").trim();
if (adsTxt !== "google.com, pub-8505444807913553, DIRECT, f08c47fec0942fa0") failures.push("ads.txt publisher line changed unexpectedly");

if (excluded.length) warnings.push(`${excluded.length} legacy/template articles remain intentionally noindex and absent from primary discovery surfaces.`);
warnings.push(`${noindexTools.length} smaller utilities remain usable but noindex and outside the AdSense route allowlist.`);

console.log("WorkflowTools.space content and page-value audit");
console.log(`Indexable articles: ${indexable.length}`);
console.log(`Noindex articles: ${excluded.length}`);
console.log(`Live tools: ${liveTools.length}`);
console.log(`Indexable core tools: ${indexableTools.length}`);
console.log(`Noindex utilities: ${noindexTools.length}`);
for (const warning of warnings) console.log(`WARN: ${warning}`);
if (failures.length) {
  console.error(`FAIL: ${failures.length} issue(s) found:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("PASS: indexable content, page-value, internal-link, monetization, and duplication checks passed.");
}
