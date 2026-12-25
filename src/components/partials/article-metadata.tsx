import { FlexBox } from "@/components/ui/flexbox";

import type { TIcon } from "@/types";

interface IArticleMetadataProps {
  items: {
    key: string;
    icon: TIcon;
    content: string;
  }[];
}

export function ArticleMetadata({ items }: IArticleMetadataProps) {
  return (
    <FlexBox className="flex-wrap gap-3">
      {items.map((item) => (
        <FlexBox
          key={item.key}
          align="middle_left"
          className="bg-container/50 w-fit rounded-xl border px-2 py-1 text-[13px] text-nowrap">
          <item.icon /> {item.content}
        </FlexBox>
      ))}
    </FlexBox>
  );
}
