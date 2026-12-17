import type { Metadata } from "next";

import { CodeClient } from "@/components/pages/code-client";

import { loadCode, loadCodeList } from "@/lib/loader";

interface ISlug {
  slug: string;
}

interface ICodePageParams {
  params: Promise<ISlug>;
}

export async function generateMetadata({ params }: ICodePageParams): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await loadCode(slug);
  return { title: meta.title };
}

export async function generateStaticParams(): Promise<ISlug[]> {
  const metas = await loadCodeList();
  return metas.map((code) => ({ slug: code.slug }));
}

export default async function CodePage({ params }: ICodePageParams) {
  const { slug } = await params;
  const { content, meta } = await loadCode(slug);

  return <CodeClient meta={meta} content={content} />;
}
