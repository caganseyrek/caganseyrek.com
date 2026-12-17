import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { default as parseFrontmatter } from "gray-matter";

import type { IArticleMeta, ICodeMeta, IListedArticle, IListedCode } from "@/types";

interface ILoadedContent<TMeta> {
  meta: TMeta;
  content: string;
}

type TFileType = "code" | "article";

const LIBRARY_DIR: string = join(process.cwd(), "contents/library");
const ARTICLES_DIR: string = join(process.cwd(), "contents/articles");

function getDirPath(type: TFileType): string {
  return type === "code" ? LIBRARY_DIR : ARTICLES_DIR;
}

function getFilePath(type: TFileType, slug: string): string {
  const dir = getDirPath(type);
  return join(dir, slug);
}

async function loadFile<TMeta>(type: TFileType, slug: string): Promise<ILoadedContent<TMeta>> {
  const filePath = getFilePath(type, `${slug}.md`);

  const file = await readFile(filePath, "utf-8");
  const { data, content } = parseFrontmatter(file);

  return {
    meta: data as TMeta,
    content,
  };
}

async function loadMetas<TMeta>(type: TFileType): Promise<TMeta[]> {
  const dir = getDirPath(type);

  const entries = await readdir(dir, { withFileTypes: true });
  const mdFiles = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md"));

  const metas: (TMeta & { slug: string })[] = [];

  for (const file of mdFiles) {
    const filePath = join(dir, file.name);
    const fileContent = await readFile(filePath, "utf-8");

    metas.push({
      ...(parseFrontmatter(fileContent).data as TMeta),
      slug: file.name.replace(".md", ""),
    });
  }

  return metas;
}

export async function loadCode(slug: string): Promise<ILoadedContent<ICodeMeta>> {
  return await loadFile<ICodeMeta>("code", slug);
}

export async function loadArticle(slug: string): Promise<ILoadedContent<IArticleMeta>> {
  return await loadFile<IArticleMeta>("article", slug);
}

export async function loadCodeList(): Promise<IListedCode[]> {
  return await loadMetas<IListedCode>("code");
}

export async function loadArticleList(): Promise<IListedArticle[]> {
  return await loadMetas<IListedArticle>("article");
}
