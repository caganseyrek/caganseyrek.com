import type { MetadataRoute } from "next";

import { paths } from "@/data/menu";
import { metadata } from "@/data/metadata";

import { loadCodeList } from "@/utils/loader";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const mappedPaths: MetadataRoute.Sitemap = Object.values(paths).map((path) => ({
    url: `${metadata.urls.site}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  // const articles = await loadArticleList();
  // const mappedArticles: MetadataRoute.Sitemap = articles.map((article) => ({
  //   url: `${metadata.urls.site}${paths.articles}/${article.slug}`,
  //   changeFrequency: "yearly",
  //   priority: 0.8,
  // }));

  const codes = await loadCodeList();
  const mappedCodes: MetadataRoute.Sitemap = codes.map((code) => ({
    url: `${metadata.urls.site}${paths.library}/${code.slug}`,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...mappedPaths, ...mappedCodes];
}
