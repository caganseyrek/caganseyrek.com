import type { ReactNode } from "react";

import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";

import type { IWrapper } from "@/types";

interface ICalloutProps extends IWrapper {
  type: "not";
  title?: string;
  content?: ReactNode;
}

/**
 * Separete content and children properties are mainly for prettier's formatting
 * which seems to sometimes split inline jsx components in markdown content
 * (when using `children` property) into separate `p` elements
 *
 * Using `content` prevents this so it is available for fallback.
 *
 * `children` have priority over `content` when both are used.
 */
export function Callout({ type, title, content, className, children }: ICalloutProps) {
  return (
    <FlexBox
      direction="column"
      className={cn("bg-container gap-3 rounded-xl border border-l-6 p-3", className)}>
      <div className="text-foreground font-medium tracking-tight">
        {title ?? type.toLocaleUpperCase("tr-TR")}
      </div>
      <div className="[&_code]:bg-border">{children ?? content}</div>
    </FlexBox>
  );
}
