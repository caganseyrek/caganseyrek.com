"use client";

import { Tooltip as TooltipComponent } from "@base-ui/react/tooltip";
import { cn } from "cn";

export const createHandle = TooltipComponent.createHandle;

export function TooltipProvider({ delay = 100, ...props }: TooltipComponent.Provider.Props) {
  return <TooltipComponent.Provider delay={delay} {...props} />;
}

export function Tooltip({ ...props }: TooltipComponent.Root.Props) {
  return <TooltipComponent.Root {...props} />;
}

interface ITooltipTriggerProps extends TooltipComponent.Trigger.Props {
  dottedUnderline?: boolean;
}

export function TooltipTrigger({ dottedUnderline, className, ...props }: ITooltipTriggerProps) {
  return (
    <TooltipComponent.Trigger
      className={cn(dottedUnderline && "underline decoration-dotted", className)}
      {...props}
    />
  );
}

export function TooltipContent({
  side = "bottom",
  sideOffset = 10,
  align = "center",
  alignOffset = 0,
  className,
  children,
  ...props
}: TooltipComponent.Popup.Props &
  Pick<TooltipComponent.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <TooltipComponent.Portal>
      <TooltipComponent.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50">
        <TooltipComponent.Popup
          data-slot="tooltip-content"
          className={cn(
            "bg-foreground text-background origin-(--transform-origin)",
            "z-50 inline-flex w-fit max-w-xs items-center gap-1.5 rounded-xl px-3 py-2 text-xs",

            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
            "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",

            "data-[side=left]:slide-in-from-right-2",
            "data-[side=right]:slide-in-from-left-2",
            "data-[side=top]:slide-in-from-bottom-2",
            "data-[side=bottom]:slide-in-from-top-2",
            "data-[side=inline-end]:slide-in-from-left-2",
            "data-[side=inline-start]:slide-in-from-right-2",

            "data-[state=delayed-open]:animate-in",
            "data-[state=delayed-open]:fade-in-0",
            "data-[state=delayed-open]:zoom-in-95",

            className,
          )}
          {...props}>
          {children}
          <TooltipComponent.Arrow
            className={cn(
              "bg-foreground fill-foreground z-50 size-3 rounded-xs",
              "translate-y-[calc(-50%-2px)] rotate-45",

              "data-[side=left]:top-1/2!",
              "data-[side=left]:-right-1",
              "data-[side=left]:-translate-y-1/2",

              "data-[side=right]:top-1/2!",
              "data-[side=right]:-left-1",
              "data-[side=right]:-translate-y-1/2",

              "data-[side=bottom]:top-1",
              "data-[side=top]:-bottom-2.5",

              "data-[side=inline-end]:top-1/2!",
              "data-[side=inline-end]:-left-1",
              "data-[side=inline-end]:-translate-y-1/2",

              "data-[side=inline-start]:top-1/2!",
              "data-[side=inline-start]:-right-1",
              "data-[side=inline-start]:-translate-y-1/2",
            )}
          />
        </TooltipComponent.Popup>
      </TooltipComponent.Positioner>
    </TooltipComponent.Portal>
  );
}
