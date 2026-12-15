"use client";

import { StickyNoteIcon } from "lucide-react";

import { DisplayContainer } from "@/components/pages/partials/display-container";
import { DisplayGrid } from "@/components/pages/partials/display-grid";
import { PageTitle } from "@/components/pages/partials/page-title";

import { paths } from "@/data/menu";

import type { IListedArticle } from "@/types";

interface IArticlesClientProps {
  articles: IListedArticle[];
}

export function ArticlesClient({ articles }: IArticlesClientProps) {
  return (
    <>
      <PageTitle
        title="Yazılar"
        description="Yazılım, teknoloji ve merak ettiğim diğer konular üzerine yazılar"
      />

      <DisplayGrid<IListedArticle>
        data={articles}
        search={{
          placeholder: "Yazılarda ara...",
          getSearchableText: (data) => [data.title, data.description],
          notFoundMessage: "Aramaya göre yazı bulunamadı",
        }}
        emptyMessage="Burada hiç yazı yok..."
        renderContainer={(article) => (
          <DisplayContainer
            key={article.title}
            title={article.title}
            description={article.description}
            labels={[article.publishedAt.toLocaleDateString("tr-TR")]}
            links={[
              {
                key: "code-page-link",
                icon: StickyNoteIcon,
                label: "İncele",
                destination: {
                  type: "internal",
                  path: `${paths.articles}/${article.slug}`,
                },
              },
            ]}
          />
        )}
      />
    </>
  );
}
