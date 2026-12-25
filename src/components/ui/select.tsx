"use client";

import { Fragment, useMemo } from "react";

import { Select as SelectComponent } from "@base-ui/react/select";
import { cn } from "cn";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FlexBox } from "@/components/ui/flexbox";

interface ISelectProps {
  label?: string;
  placeholder: string;
  options?: {
    allowMultiple?: boolean;
    popup: Pick<
      SelectComponent.Positioner.Props,
      "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
    >;
  };
  defaultValue: string;
  itemGroups: {
    groupKey: string;
    groupName: string;
    groupItems: {
      key: string;
      label: string;
      value: string;
    }[];
  }[];
}

export function Select({ label, placeholder, options, defaultValue, itemGroups }: ISelectProps) {
  const selectItems = useMemo(
    () =>
      itemGroups.flatMap((group) =>
        group.groupItems.map((item) => ({ label: item.label, value: item.value })),
      ),
    [itemGroups],
  );

  return (
    <SelectComponent.Root
      items={selectItems}
      defaultValue={defaultValue}
      multiple={options?.allowMultiple ?? false}>
      {label && <SelectComponent.Label className="">{label}</SelectComponent.Label>}
      <SelectComponent.Trigger
        className={cn(
          "focus-visible:border-ring! focus-visible:ring-ring/50 focus-visible:ring-3",

          "flex h-8 w-50 items-center justify-between gap-1.5 rounded-lg py-2 pr-2 pl-2.5",
          "whitespace-nowrap transition-colors outline-none select-none",
          "disabled:cursor-not-allowed disabled:opacity-50",

          "aria-invalid:ring-3",
          "aria-invalid:border-destructive dark:aria-invalid:border-destructive/50",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        )}
        render={<Button />}>
        <SelectComponent.Value
          placeholder={placeholder}
          className="line-clamp-1 flex flex-1 items-center gap-1.5 text-left"
        />
        <SelectComponent.Icon render={<ChevronDownIcon />} />
      </SelectComponent.Trigger>

      <SelectComponent.Portal>
        <SelectComponent.Positioner
          side={options?.popup.side ?? "bottom"}
          sideOffset={options?.popup.sideOffset ?? 4}
          align={options?.popup.align ?? "center"}
          alignOffset={options?.popup.alignOffset ?? 0}
          alignItemWithTrigger={options?.popup.alignItemWithTrigger ?? true}
          className="isolate z-50">
          <SelectComponent.Popup
            data-align-trigger={options?.popup.alignItemWithTrigger ?? true}
            className={cn(
              "bg-container rounded-xl border shadow-md",
              "relative isolate z-50 overflow-x-hidden overflow-y-auto duration-100",
              "max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin)",

              "data-[side=left]:slide-in-from-right-2",
              "data-[side=right]:slide-in-from-left-2",
              "data-[side=top]:slide-in-from-bottom-2",
              "data-[side=bottom]:slide-in-from-top-2",
              "data-[side=inline-end]:slide-in-from-left-2",
              "data-[side=inline-start]:slide-in-from-right-2",

              "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
              "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            )}>
            <SelectComponent.ScrollUpArrow
              className={cn(
                "bg-container top-0 z-10 flex w-full cursor-default items-center justify-center py-1",
                "[&_svg:not([class*='size-'])]:size-4",
              )}
              render={<ChevronUpIcon />}
            />

            <SelectComponent.List>
              {itemGroups.map((group, index) => (
                <Fragment key={group.groupKey}>
                  {index !== 0 && (
                    <SelectComponent.Separator className="bg-border pointer-events-none my-1 h-px" />
                  )}
                  <SelectComponent.Group
                    render={<FlexBox direction="column" />}
                    className="scroll-my-1 gap-0.5 p-1.5">
                    <SelectComponent.GroupLabel className="text-foreground px-1.5 py-1 text-xs">
                      {group.groupName}
                    </SelectComponent.GroupLabel>

                    {group.groupItems.map((item) => (
                      <SelectComponent.Item
                        key={item.key}
                        label={item.label}
                        value={item.value}
                        className={cn(
                          "hover:bg-container-hover",
                          "data-selected:bg-container-item",
                          "data-selected:hover:bg-container-item-hover",
                          "data-selected:text-foreground",

                          "flex w-full items-center gap-1.5 rounded-md py-1.25 pr-8 pl-2",
                          "relative cursor-pointer outline-hidden select-none",

                          "focus:bg-accent",
                          "focus:text-accent-foreground",

                          "data-disabled:pointer-events-none",
                          "data-disabled:opacity-50",

                          "*:[span]:last:flex",
                          "*:[span]:last:items-center",
                          "*:[span]:last:gap-2",
                        )}>
                        <SelectComponent.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
                          {item.label}
                        </SelectComponent.ItemText>

                        <SelectComponent.ItemIndicator
                          render={
                            <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                              <CheckIcon className="pointer-events-none" />
                            </span>
                          }
                        />
                      </SelectComponent.Item>
                    ))}
                  </SelectComponent.Group>
                </Fragment>
              ))}
            </SelectComponent.List>

            <SelectComponent.ScrollDownArrow
              className={cn(
                "bg-popover bottom-0 z-10 flex w-full cursor-default items-center justify-center py-1",
                "[&_svg:not([class*='size-'])]:size-4",
              )}
              render={<ChevronDownIcon />}
            />
          </SelectComponent.Popup>
        </SelectComponent.Positioner>
      </SelectComponent.Portal>
    </SelectComponent.Root>
  );
}
