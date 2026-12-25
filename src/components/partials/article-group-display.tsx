import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";
import { Link } from "@/components/ui/link";

import { formatDate } from "@/lib/utils";

import { paths } from "@/data/menu";

import type { IGroup, IListedArticle } from "@/types";

interface IArticleGroupDisplayProps {
  group: IGroup<IListedArticle>;
}

export function ArticleGroupDisplay({ group }: IArticleGroupDisplayProps) {
  return (
    <FlexBox direction="column">
      <h2 className="text-foreground px-3 text-lg font-semibold tracking-tight">{group.title}</h2>

      <FlexBox direction="column" className="bg-container gap-0 rounded-xl border">
        {group.items.map((article) => (
          <FlexBox
            key={article.slug}
            as={Link}
            destination={{ type: "internal", path: `${paths.articles}/${article.slug}` }}
            className={cn(
              "hover:bg-container-hover group p-3",
              "not-last-of-type:border-b first-of-type:rounded-t-xl last-of-type:rounded-b-xl",
              "max-[768px]:flex-col-reverse",
            )}>
            <FlexBox align="middle_left" className="w-40 tracking-tight">
              {formatDate(article.lastUpdatedAt)}
            </FlexBox>

            <h3
              className={cn(
                "group-hover:decoration-primary",
                "text-primary w-full truncate tracking-tight underline decoration-transparent",
              )}>
              {article.title}
            </h3>
          </FlexBox>
        ))}
      </FlexBox>
    </FlexBox>
  );
}
