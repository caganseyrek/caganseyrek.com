import type { MetadataRoute } from "next";

import { loadArticleList } from "@/lib/loader";

import { paths } from "@/data/menu";
import { metadata } from "@/data/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const mappedPaths: MetadataRoute.Sitemap = Object.values(paths).map((path) => ({
    url: `${metadata.urls.site}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const articles = await loadArticleList();
  const mappedArticles: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${metadata.urls.site}${paths.articles}/${article.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...mappedPaths, ...mappedArticles];
}
