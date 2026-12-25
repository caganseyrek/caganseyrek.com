"use client";

import { ScrollArea as ScrollAreaComponent } from "@base-ui/react/scroll-area";
import { cn } from "cn";

export function ScrollArea({ className, children, ...props }: ScrollAreaComponent.Root.Props) {
  return (
    <ScrollAreaComponent.Root className={cn("relative", className)} {...props}>
      <ScrollAreaComponent.Viewport
        className={cn(
          "size-full rounded-[inherit] transition-[color,box-shadow] outline-none",
          "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-1",
        )}>
        <ScrollAreaComponent.Content>{children}</ScrollAreaComponent.Content>
      </ScrollAreaComponent.Viewport>

      <ScrollBar />
      <ScrollAreaComponent.Corner />
    </ScrollAreaComponent.Root>
  );
}

export function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaComponent.Scrollbar.Props) {
  return (
    <ScrollAreaComponent.Scrollbar
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none",

        "data-[orientation=horizontal]:h-2.5",
        "data-[orientation=horizontal]:flex-col",
        "data-[orientation=vertical]:h-full",
        "data-[orientation=vertical]:w-2.5",
        className,
      )}
      {...props}>
      <ScrollAreaComponent.Thumb className="bg-border hover:bg-border-hover relative flex-1 rounded-full" />
    </ScrollAreaComponent.Scrollbar>
  );
}
