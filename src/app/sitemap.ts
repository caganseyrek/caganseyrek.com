import type { MetadataRoute } from "next";

import { paths } from "@/data/menu-items";
import { metadata } from "@/data/metadata";
import { resources } from "@/data/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const mappedPaths: MetadataRoute.Sitemap = Object.values(paths).map((path) => ({
    url: `${metadata.urls.site}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const mappedResources: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: `${metadata.urls.site}${paths.kutuphane}/${resource.pathKey}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...mappedPaths, ...mappedResources];
}
