"use client";

import { Checkbox as CheckboxComponent } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "lucide-react";

export function Checkbox({ className, ...props }: CheckboxComponent.Root.Props) {
  return (
    <CheckboxComponent.Root
      aria-invalid
      className={cn(
        "peer border-input! dark:bg-input/30",
        "relative flex size-4 shrink-0 items-center justify-center rounded-sm border transition-none outline-none",
        "focus-visible:border-ring! focus-visible:ring-ring/50 focus-visible:ring-3",
        "after:absolute after:-inset-x-3 after:-inset-y-2",

        "data-checked:border-primary!",
        "data-checked:bg-primary/35! dark:data-checked:bg-primary/25!",
        "data-checked:text-primary",

        "group-has-disabled/field:opacity-50",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}>
      <CheckboxComponent.Indicator className="grid place-content-center text-current transition-none">
        <CheckIcon className="size-3.5" />
      </CheckboxComponent.Indicator>
    </CheckboxComponent.Root>
  );
}
