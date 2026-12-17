import type { Metadata } from "next";

import { ArticlesClient } from "@/components/pages/articles-client";

export const metadata: Metadata = {
  title: "Yazılar",
};

export default async function ArticlesPage() {
  return <ArticlesClient articles={[]} />;
}
