import { metadata } from "@/data/metadata";

export function isExternalLink(href: string): boolean {
  const url = new URL(href, metadata.urls.site);
  const baseUrl = new URL(metadata.urls.site);

  return url.origin !== baseUrl.origin;
}
