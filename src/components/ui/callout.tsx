import { cva } from "class-variance-authority";
import { cn } from "cn";
import { CircleExclamationPointIcon, InfoIcon, PenLineIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";

import type { IWrapperProps, TIcon } from "@/types";

type TCalloutType = "info" | "note" | "important";

const calloutDetails: Record<TCalloutType, { title: string; icon: TIcon }> = {
  note: { title: "Not", icon: PenLineIcon },
  info: { title: "Bilgi", icon: InfoIcon },
  important: { title: "Önemli", icon: CircleExclamationPointIcon },
};

const calloutVariants = cva<{ variant: Record<TCalloutType, string> }>(
  [
    "gap-3 rounded-xl border border-l-6 p-3",
    "[&_code]:my-px [&_code]:inline-block [&_code]:rounded-md [&_code]:px-1 [&_code]:py-px [&_code]:text-[12.5px]",
  ],
  {
    variants: {
      variant: {
        note: "bg-container [&_code]:bg-border",
        info: cn(
          "border-blue-500! bg-blue-200 [&_code]:bg-blue-300 text-blue-800",
          "dark:border-blue-800! dark:bg-blue-950 dark:[&_code]:bg-blue-900 dark:text-blue-200",
        ),
        important: cn(
          "border-yellow-500! bg-yellow-100 [&_code]:bg-yellow-300 text-yellow-800",
          "dark:border-yellow-800! dark:bg-yellow-950 dark:[&_code]:bg-yellow-900 dark:text-yellow-100",
        ),
      },
    },
    defaultVariants: {
      variant: "note",
    },
  },
);

export interface ICalloutProps extends Pick<IWrapperProps, "children"> {
  type: TCalloutType;
}

export function Callout({ type, children }: ICalloutProps) {
  const { title, icon: Icon } = calloutDetails[type];

  return (
    <FlexBox direction="column" className={cn(calloutVariants({ variant: type }))}>
      <FlexBox
        data-slot="callout-title"
        align="middle_left"
        className="gap-2 font-semibold tracking-tight">
        <Icon className={cn(type === "note" ? "mx-0.5" : "size-4.5")} /> {title}
      </FlexBox>
      <div className="[&_a]:font-medium [&_a]:text-inherit! [&_a]:decoration-current! [&_a]:hover:text-inherit! [&_a]:hover:decoration-2">
        {children}
      </div>
    </FlexBox>
  );
}

// For the remark plugin
export function getValidCalloutType(type: any): TCalloutType {
  if ((["info", "note", "important"] as TCalloutType[]).includes(type)) {
    return type as TCalloutType;
  }
  return "info";
}
