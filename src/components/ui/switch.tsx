"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer group/switch",
        "focus-visible:border-ring! focus-visible:ring-ring/50 focus-visible:ring-3",
        "relative inline-flex items-center rounded-full border",
        "h-5.5 w-9 shrink-0 transition-all outline-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",

        "data-checked:border-primary!",
        "data-checked:bg-primary/35!",
        "data-unchecked:bg-input/50",

        "data-disabled:cursor-not-allowed",
        "data-disabled:opacity-50",

        "aria-invalid:ring-3",
        "aria-invalid:not-data-checked:border-destructive! dark:aria-invalid:not-data-checked:border-destructive/50!",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",

        "group-has-focus-visible/field-label:border-transparent",
        "group-has-focus-visible/field-label:ring-0",
        className,
      )}
      {...props}>
      <SwitchPrimitive.Thumb
        className={cn(
          "size-4.5 rounded-full",
          "data-checked:bg-primary",
          "data-unchecked:bg-ring",
          "pointer-events-none block ring-0 transition-transform",
          "data-checked:translate-x-[calc(100%-3px)]",
          "data-unchecked:translate-x-px",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
