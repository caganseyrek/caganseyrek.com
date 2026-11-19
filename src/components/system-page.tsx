import type { ReactNode } from "react";

import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";

import { paths } from "@/data/menu-items";

type TCustomPageProps = { icon: ReactNode } & (
  | {
      type: "error" | "not_found";
      content: {
        title: string;
        description: string;
      };
    }
  | {
      type: "loading";
    }
);

export function SystemPage(props: TCustomPageProps) {
  if (props.type === "loading") {
    return (
      <FlexBox
        direction="column"
        align="center_center"
        className="p-lg h-80 max-w-192.5 gap-3 p-3.75">
        {props.icon}
      </FlexBox>
    );
  }

  return (
    <FlexBox
      direction="column"
      align="center_center"
      className="p-lg h-80 max-w-192.5 gap-6 p-3.75">
      {props.icon}

      <FlexBox direction="column" align="top_center" className="gap-0">
        <h3 className="text-foreground text-xl font-semibold">{props.content.title}</h3>
        <span className="text-foreground-muted">{props.content.description}</span>
      </FlexBox>

      <Link asButton destination={{ type: "internal", path: paths.anasayfa }}>
        Ana sayfaya dön
      </Link>
    </FlexBox>
  );
}
