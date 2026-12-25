import type { ElementType } from "react";

import { cn } from "cn";

import type { TAsComponentProps } from "@/types";

type TDirection = "row" | "reversed_row" | "column" | "reversed_column";
type TAlignment =
  | "top_left"
  | "top_center"
  | "top_right"
  | "middle_left"
  | "middle_center"
  | "middle_right"
  | "bottom_left"
  | "bottom_center"
  | "bottom_right";

const alignmentMap = {
  row: {
    top_left: "items-start justify-start",
    top_center: "items-start justify-center",
    top_right: "items-start justify-end",
    middle_left: "items-center justify-start",
    middle_center: "items-center justify-center",
    middle_right: "items-center justify-end",
    bottom_left: "items-end justify-start",
    bottom_center: "items-end justify-center",
    bottom_right: "items-end justify-end",
  },
  column: {
    top_left: "justify-start items-start",
    top_center: "justify-start items-center",
    top_right: "justify-start items-end",
    middle_left: "justify-center items-start",
    middle_center: "justify-center items-center",
    middle_right: "justify-center items-end",
    bottom_left: "justify-end items-start",
    bottom_center: "justify-end items-center",
    bottom_right: "justify-end items-end",
  },
} as const;

const directionMap = {
  row: "flex-row",
  reversed_row: "flex-row-reverse",
  column: "flex-col",
  reversed_column: "flex-col-reverse",
} as const;

type TFlexBoxProps<TElement extends ElementType = "div"> = TAsComponentProps<
  TElement,
  { inline?: boolean; direction?: TDirection; align?: TAlignment }
>;

export function FlexBox<T extends ElementType = "div">({
  as,
  inline = false,
  align = "top_left",
  direction = "row",
  className,
  children,
  ...props
}: TFlexBoxProps<T>) {
  const Component = as ?? "div";
  return (
    <Component
      className={cn(
        "w-full gap-1.5",
        inline ? "inline-flex" : "flex",
        directionMap[direction],
        direction.includes("row") ? alignmentMap.row[align] : alignmentMap.column[align],
        className,
      )}
      {...props}>
      {children}
    </Component>
  );
}
