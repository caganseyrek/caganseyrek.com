import type { Metadata } from "next";

import { ArticlesPageClient } from "@/components/pages/articles-page-client";

import { loadArticleList } from "@/lib/loader";

export const metadata: Metadata = {
  title: "Yazılar",
};

export default async function ArticlesPage() {
  const articleGroups = await loadArticleList();

  return <ArticlesPageClient articleGroups={articleGroups} />;
}
