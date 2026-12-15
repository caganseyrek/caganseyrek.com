import { readdir } from "node:fs/promises";
import { join } from "node:path";

import type { IArticleMeta, ICodeMeta, IListedArticle, IListedCode } from "@/types";

const LIBRARY_DIR: string = join(process.cwd(), "src/contents/library");
const ARTICLES_DIR: string = join(process.cwd(), "src/contents/articles");

export async function loadCodeList(slug?: string): Promise<IListedCode[]> {
  try {
    const library = await readdir(LIBRARY_DIR, { withFileTypes: true });
    const files = library.filter((content) => content.isFile() && content.name.endsWith(".mdx"));

    if (files.length === 0) {
      return [];
    }

    const list: IListedCode[] = [];
    for (const file of files) {
      const fileContents = await import(`@/contents/library/${file.name}`);
      list.push({
        slug: file.name.replace(/\.mdx$/, ""),
        ...fileContents.meta,
      });
    }
    if (slug) {
      return list.filter((code) => code.slug === slug);
    }
    return list;
  } catch {
    return [];
  }
}

export async function loadArticleList(slug?: string): Promise<IListedArticle[]> {
  try {
    const articles = await readdir(ARTICLES_DIR, { withFileTypes: true });
    const files = articles.filter((content) => content.isFile() && content.name.endsWith(".mdx"));

    if (files.length === 0) {
      return [];
    }

    const list: IListedArticle[] = [];
    for (const file of files) {
      const fileContents = await import(`@/contents/articles/${file.name}`);
      list.push({
        slug: file.name.replace(/\.mdx$/, ""),
        ...fileContents.meta,
      });
    }
    if (slug) {
      return list.filter((article) => article.slug === slug);
    }
    return list;
  } catch {
    return [];
  }
}

export async function loadCode(slug: string) {
  try {
    const { default: content, meta } = await import(`@/contents/library/${slug}.mdx`);
    return { content, meta: meta as ICodeMeta };
  } catch {
    return null;
  }
}

export async function loadArticle(slug: string) {
  try {
    const { default: content, meta } = await import(`@/contents/articles/${slug}.mdx`);
    return { content, meta: meta as IArticleMeta };
  } catch {
    return null;
  }
}
