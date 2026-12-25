import { ArrowLeftIcon, CalendarIcon, TagIcon } from "lucide-react";
import type { Metadata } from "next";

import { FlexBox } from "@/components/ui/flexbox";
import { Link } from "@/components/ui/link";

import { ArticleMetadata } from "@/components/partials/article-metadata";
import { PageTitle } from "@/components/partials/page-title";

import { AsyncMarkdown } from "@/components/markdown/async-markdown";

import { loadArticle, loadArticleList } from "@/lib/loader";
import { formatDate } from "@/lib/utils";

import { paths } from "@/data/menu";

interface ISlug {
  slug: string;
}

interface IArticlePageParams {
  params: Promise<ISlug>;
}

export async function generateMetadata({ params }: IArticlePageParams): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await loadArticle(slug);
  return { title: meta.title };
}

export async function generateStaticParams(): Promise<ISlug[]> {
  const metas = await loadArticleList();
  return metas.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: IArticlePageParams) {
  const { slug } = await params;
  const { content, meta } = await loadArticle(slug);

  return (
    <>
      <FlexBox align="middle_left" className="gap-3">
        <Link destination={{ type: "internal", path: paths.articles }} asButton={{ size: "icon" }}>
          <ArrowLeftIcon /> <span className="sr-only">Yazılara dön</span>
        </Link>

        <PageTitle title={meta.title} />
      </FlexBox>

      <ArticleMetadata
        items={[
          {
            key: "lastUpdatedAt",
            content: `Son güncelleme: ${formatDate(meta.lastUpdatedAt)}`,
            icon: CalendarIcon,
          },
          {
            key: "typeAndStack",
            content: meta.tags.join(", "),
            icon: TagIcon,
          },
        ]}
      />

      <FlexBox as="article" direction="column" className="gap-4.5 px-1">
        <AsyncMarkdown content={content} />
      </FlexBox>
    </>
  );
}
