"use client";

import { ArrowLeftIcon } from "lucide-react";
import { useParams } from "next/navigation";

import NotFoundPage from "@/app/not-found";

import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";

import { PageTitle } from "@/components/page-title";

import { cn, getResource } from "@/lib/utils";

import { paths } from "@/data/menu-items";

export function KutuphaneKaynakPage() {
  const { pathKey } = useParams<{ pathKey: string }>();
  const resource = getResource.byPathKey(pathKey);

  if (!resource) {
    return <NotFoundPage />;
  }

  return (
    <>
      <FlexBox align="center_left" className="w-fit gap-3">
        <Link asButton={{ size: "icon" }} destination={{ type: "internal", path: paths.kutuphane }}>
          <ArrowLeftIcon />
        </Link>

        <PageTitle title={resource.title} description={resource.description} />
      </FlexBox>

      <FlexBox
        direction="column"
        className={cn(
          "gap-4.5",
          "px-1",
          "[&_b]:text-foreground",
          "[&_b]:font-medium",

          "[&_ul,ol]:pl-4",
          "[&_ul]:list-disc",
          "[&_ol]:list-decimal",
          "[&_li]:marker:text-foreground",
          "[&_li]:py-0.5",

          "[&_code:not(pre_code)]:bg-gray-3",
          "[&_code:not(pre_code)]:my-px",
          "[&_code:not(pre_code)]:inline-block",
          "[&_code:not(pre_code)]:rounded-xs",
          "[&_code:not(pre_code)]:px-1",
          "[&_code:not(pre_code)]:py-px",
          "[&_code:not(pre_code)]:text-[13px]",

          "[&_h2,h3]:text-foreground",
          "[&_h2,h3]:mt-3",
          "[&_h2,h3]:font-medium",
          "[&_h2,h3]:tracking-tight",
          "[&_h2]:text-xl",
          "[&_h3]:text-lg",

          "[&_div.container]:p-3",
          "[&_div.container]:bg-gray-1",
          "[&_div.container]:border",
          "[&_div.container]:border-l-6",
          "[&_div.container]:border-gray-2",
          "[&_div.container]:rounded-lg",

          "[&_div.container_span.container-title]:block",
          "[&_div.container_span.container-title]:mb-2",
          "[&_div.container_span.container-title]:text-foreground",
          "[&_div.container_span.container-title]:font-medium",
          "[&_div.container_span.container-title]:tracking-tight",

          "[&_table]:w-full",
          "[&_table]:border",
          "[&_table]:border-separate",
          "[&_table]:border-spacing-0",
          "[&_table]:border-gray-2",
          "[&_table]:rounded-lg",

          "[&_.table-wrapper]:w-full",
          "[&_.table-wrapper]:min-w-0",
          "[&_.table-wrapper]:overflow-x-auto",
          "[&_.table-wrapper_table]:max-[800px]:w-max",
          "[&_.table-wrapper_table]:max-[800px]:max-w-200",
          "[&_.table-wrapper_table]:max-[800px]:min-w-full",

          "[&_thead_tr_th]:p-2",
          "[&_thead_tr_th]:border-b",
          "[&_thead_tr_th]:border-gray-3",
          "[&_thead_tr_th]:box-border",
          "[&_thead_tr_th]:bg-gray-1",
          "[&_thead_tr_th]:text-left",
          "[&_thead_tr_th]:text-foreground",

          "[&_tbody_tr_td]:p-2",
          "[&_tbody_tr_td]:box-border",
          "[&_tbody_tr:nth-child(even)]:bg-gray-1/40",

          "[&_tfoot_tr_th]:p-2",
          "[&_tfoot_tr_th]:border-t",
          "[&_tfoot_tr_th]:border-gray-3",
          "[&_tfoot_tr_th]:box-border",
          "[&_tfoot_tr_th]:bg-gray-1",
          "[&_tfoot_tr_th]:text-left",
          "[&_tfoot_tr_th]:text-foreground",

          "[&_th:not(:last-child)]:border-r",
          "[&_th:not(:last-child)]:border-gray-3",

          "[&_td:not(:last-child)]:border-r",
          "[&_td:not(:last-child)]:border-gray-3",

          "[&_tr:not(:last-child)_td]:border-b",
          "[&_tr:not(:last-child)_td]:border-gray-3",

          "[&:has(thead)_thead_th:first-child]:rounded-tl-[9px]",
          "[&:has(thead)_thead_th:last-child]:rounded-tr-[9px]",

          "[&:has(tfoot)_tfoot_th:first-child]:rounded-bl-[9px]",
          "[&:has(tfoot)_tfoot_th:last-child]:rounded-br-[9px]",

          "[&:not(:has(thead))_tbody_tr:first-child_td:first-child]:rounded-tl-[9px]",
          "[&:not(:has(thead))_tbody_tr:first-child_td:last-child]:rounded-tr-[9px]",

          "[&:not(:has(tfoot))_tbody_tr:last-child_td:first-child]:rounded-bl-[9px]",
          "[&:not(:has(tfoot))_tbody_tr:last-child_td:last-child]:rounded-br-[9px]",
        )}>
        <resource.pageContent />
      </FlexBox>
    </>
  );
}
