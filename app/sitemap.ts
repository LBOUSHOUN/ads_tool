import type { MetadataRoute } from "next";
import { getIndexableArticles } from "@/lib/articles";
import { getIndexableTools } from "@/lib/tools";
import { absoluteUrl } from "@/lib/utils";

function isoDate(date: string | Date) {
  return new Date(date).toISOString();
}


export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getIndexableArticles();
  const siteLastModified = isoDate("2026-08-10");
  const staticRoutes = [
    "",
    "/tools",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/editorial-policy",
    "/cookie-policy",
    "/authors/hamza-bouhouch"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: siteLastModified
    })),
    ...getIndexableTools().map((tool) => ({
      url: absoluteUrl(`/tools/${tool.slug}`),
      lastModified: siteLastModified
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: isoDate(article.updatedDate)
    }))
  ];
}
