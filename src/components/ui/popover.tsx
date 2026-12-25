"use client";

import { Popover as PopoverComponent } from "@base-ui/react/popover";
import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";

export function Popover({ ...props }: PopoverComponent.Root.Props) {
  return <PopoverComponent.Root {...props} />;
}

export function PopoverTrigger({ ...props }: PopoverComponent.Trigger.Props) {
  return <PopoverComponent.Trigger {...props} />;
}

type TPopoverContentProps = PopoverComponent.Popup.Props &
  Pick<PopoverComponent.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">;

export function PopoverContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  children,
  ...props
}: TPopoverContentProps) {
  return (
    <PopoverComponent.Portal>
      <PopoverComponent.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50">
        <PopoverComponent.Popup
          render={<FlexBox direction="column" />}
          className={cn(
            "bg-container border",
            "z-50 w-72 origin-(--transform-origin) gap-3 p-3",
            "rounded-xl shadow-md outline-hidden duration-100",

            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
            "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",

            "data-[side=left]:slide-in-from-right-2",
            "data-[side=right]:slide-in-from-left-2",
            "data-[side=top]:slide-in-from-bottom-2",
            "data-[side=bottom]:slide-in-from-top-2",
            "data-[side=inline-end]:slide-in-from-left-2",
            "data-[side=inline-start]:slide-in-from-right-2",
            className,
          )}
          {...props}>
          {children}
        </PopoverComponent.Popup>
      </PopoverComponent.Positioner>
    </PopoverComponent.Portal>
  );
}

export function PopoverTitle({ className, ...props }: PopoverComponent.Title.Props) {
  return (
    <PopoverComponent.Title className={cn("text-foreground font-medium", className)} {...props} />
  );
}

export function PopoverDescription({ className, ...props }: PopoverComponent.Description.Props) {
  return <PopoverComponent.Description className={cn("text-sm", className)} {...props} />;
}
