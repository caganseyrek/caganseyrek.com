"use client";

import type { ReactNode } from "react";

import { Tabs as TabsComponent } from "@base-ui/react/tabs";
import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";

interface ITabsProps extends TabsComponent.Root.Props {
  items: {
    key: string;
    value: string;
    label: string;
    content: ReactNode;
  }[];
}

export function Tabs({ items, className, ...props }: ITabsProps) {
  return (
    <TabsComponent.Root
      render={<FlexBox className={cn("flex flex-col gap-2", className)} />}
      {...props}>
      <TabsComponent.List className="relative">
        {items.map((item) => (
          <TabsComponent.Tab
            key={`${item.key}-tab-trigger`}
            value={item.value}
            className="px-3 py-1.5">
            {item.label}
          </TabsComponent.Tab>
        ))}

        <TabsComponent.Indicator
          className={cn(
            "bg-container absolute top-0 left-0 -z-1 rounded-xl border",
            "h-full w-(--active-tab-width) translate-x-(--active-tab-left)",
            "transition-[translate,width] duration-150 ease-in-out",
          )}
        />
      </TabsComponent.List>

      <div className="bg-container w-full rounded-xl border p-3">
        {items.map((item) => (
          <TabsComponent.Panel key={`${item.key}-tab-content`} value={item.value}>
            {item.content}
          </TabsComponent.Panel>
        ))}
      </div>
    </TabsComponent.Root>
  );
}
