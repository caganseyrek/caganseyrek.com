import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { default as parseFrontmatter } from "gray-matter";

import type { IArticleContent, IArticleMeta, IListedArticle } from "@/types";

const DIR: string = join(process.cwd(), "contents");

export async function loadArticle(slug: string): Promise<IArticleContent> {
  const filePath = join(DIR, `${slug}.md`);

  const file = await readFile(filePath, "utf-8");
  const { data, content } = parseFrontmatter(file);

  return {
    meta: data as IArticleMeta,
    content,
  };
}

export async function loadArticleList(): Promise<IListedArticle[]> {
  const entries = await readdir(DIR, { withFileTypes: true });
  const mdFiles = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md"));

  const metas: IListedArticle[] = [];

  for (const file of mdFiles) {
    const filePath = join(DIR, file.name);
    const fileContent = await readFile(filePath, "utf-8");

    metas.push({
      ...(parseFrontmatter(fileContent).data as IArticleMeta),
      slug: file.name.replace(".md", ""),
    });
  }

  return metas;
}
