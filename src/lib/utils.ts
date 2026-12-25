import { TR_LOCALE } from "@/data/constants";
import { paths } from "@/data/menu";
import { metadata } from "@/data/metadata";

export function isExternalLink(href: string): boolean {
  const url = new URL(href, metadata.urls.site);
  const baseUrl = new URL(metadata.urls.site);

  return url.origin !== baseUrl.origin;
}

export function isCurrentPath(currentPath: string, itemPath: string) {
  return itemPath === paths.homepage
    ? currentPath === paths.homepage
    : currentPath.startsWith(itemPath);
}

export function normalizeSearchText(text: string) {
  return text
    .trim()
    .toLocaleLowerCase(TR_LOCALE)
    .replace(/[^\p{L}\p{N}]/gu, "");
}

export function formatDate(date: string | Date) {
  const formatter = new Intl.DateTimeFormat(TR_LOCALE, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return formatter.format(typeof date === "string" ? new Date(date) : date);
}

export function getReadingTime(content: string): number {
  const wordCount: number = content
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, "")

    // Remove inline code
    .replace(/`[^`]*`/g, "")

    // Remove images
    .replace(/!\[.*?\]\(.*?\)/g, "")

    // Keep link text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.ceil(wordCount / 200);
}
