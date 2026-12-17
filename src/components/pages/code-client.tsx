"use client";

import { ArrowLeftIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";
import { Link } from "@/components/ui/link";

import { PageTitle } from "@/components/partials/page-title";

import { Markdown } from "@/components/markdown";

import { paths } from "@/data/menu";

import type { ICodeMeta } from "@/types";

interface ICodeClientProps {
  meta: ICodeMeta;
  content: string;
}

export function CodeClient({ meta, content }: ICodeClientProps) {
  return (
    <>
      <FlexBox align="middle_left" className="gap-3">
        <Link destination={{ type: "internal", path: paths.library }} asButton={{ size: "icon" }}>
          <ArrowLeftIcon /> <span className="sr-only">Kütüphaneye dön</span>
        </Link>

        <PageTitle title={meta.title} description={meta.description} />
      </FlexBox>

      <FlexBox as="article" direction="column" className="gap-4.5 px-1">
        <Markdown content={content} />
      </FlexBox>
    </>
  );
}
