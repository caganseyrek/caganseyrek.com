"use client";

import { ArticleGroupDisplay } from "@/components/partials/article-group-display";
import { PageTitle } from "@/components/partials/page-title";
import { SearchBar } from "@/components/partials/search-bar";
import { SearchResults } from "@/components/partials/search-results";

import { useGroupSearch } from "@/hooks/use-group-seach";

import type { IGroup, IListedArticle } from "@/types";

interface IArticlesPageClientProps {
  articleGroups: IGroup<IListedArticle>[];
}

export function ArticlesPageClient({ articleGroups }: IArticlesPageClientProps) {
  const {
    query,
    setQuery,
    filteredGroups: filteredArticleGroups,
  } = useGroupSearch({
    groups: articleGroups,
    getSearchableText: (article) => [article.title, ...article.tags],
  });

  return (
    <>
      <PageTitle
        title="Yazılar"
        description="Yazılım, teknoloji ve merak ettiğim diğer konular üzerine yazılar"
      />

      <SearchBar
        value={query}
        onChange={(event) => setQuery(String(event.currentTarget.value))}
        placeholder="Yazılarda ara..."
      />

      <SearchResults
        hasAnyData={articleGroups.length > 0}
        hasResults={filteredArticleGroups.length > 0}
        noDataMessage="Burada hiç yazı yok..."
        notFoundMessage="Aramaya göre yazı bulunamadı..."
        className="flex w-full flex-col gap-6">
        {filteredArticleGroups.map((group) => (
          <ArticleGroupDisplay key={group.title} group={group} />
        ))}
      </SearchResults>
    </>
  );
}
