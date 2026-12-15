import type { Metadata } from "next";

import { ArticlesClient } from "@/components/pages/articles-client";

// import { loadArticleList } from "@/utils/loader";

export const metadata: Metadata = {
  title: "Yazılar",
};

export default async function ArticlesPage() {
  // const articles = await loadArticleList();

  return <ArticlesClient articles={[]} />;
}
