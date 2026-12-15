import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FlexBox } from "@/components/ui/flexbox";

import { PageTitle } from "@/components/pages/partials/page-title";

import { Link } from "@/components/link";

import { paths } from "@/data/menu";

import { loadCode, loadCodeList } from "@/utils/loader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = await loadCodeList(slug);
  return { title: meta[0]?.title };
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const metas = await loadCodeList();
  return metas.map((code) => ({ slug: code.slug }));
}

export default async function CodePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const loadedData = await loadCode(slug);
  if (loadedData === null) {
    notFound();
  }

  const { content: Content, meta } = loadedData;
  return (
    <>
      <FlexBox align="middle_left" className="gap-3">
        <Link destination={{ type: "internal", path: paths.library }} asButton={{ size: "icon" }}>
          <ArrowLeftIcon /> <span className="sr-only">Kütüphaneye dön</span>
        </Link>

        <PageTitle title={meta.title} description={meta.description} />
      </FlexBox>

      <FlexBox as="article" direction="column" className="gap-4.5 px-1">
        <Content />
      </FlexBox>
    </>
  );
}
