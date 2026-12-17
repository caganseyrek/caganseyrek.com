import { cva } from "class-variance-authority";
import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";

import type { TCallout } from "@/schemas/callout-types";

import type { IWrapper } from "@/types";

const calloutVariants = cva<{ variant: Record<TCallout, string> }>(
  "bg-container gap-3 rounded-xl border border-l-6 p-3",
  {
    variants: {
      variant: {
        bilgi: "",
        not: "",
        önemli: "",
      },
    },
    defaultVariants: {
      variant: "bilgi",
    },
  },
);

export interface ICalloutProps extends Pick<IWrapper, "children"> {
  type: TCallout;
  title: string;
}

export function Callout({ type, title, children }: ICalloutProps) {
  return (
    <FlexBox direction="column" className={cn(calloutVariants({ variant: type }))}>
      <div className="text-foreground font-medium tracking-tight">{title}</div>
      <div className="[&_code]:bg-border">{children}</div>
    </FlexBox>
  );
}
