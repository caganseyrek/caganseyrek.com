"use client";

import { Collapsible as CollapsibleComponent } from "@base-ui/react/collapsible";
import { cn } from "cn";

export function Collapsible(props: CollapsibleComponent.Root.Props) {
  return <CollapsibleComponent.Root {...props} />;
}

export function CollapsibleTrigger(props: CollapsibleComponent.Trigger.Props) {
  return <CollapsibleComponent.Trigger {...props} />;
}

export function CollapsibleContent({ className, ...props }: CollapsibleComponent.Panel.Props) {
  return (
    <CollapsibleComponent.Panel
      hiddenUntilFound
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden",
        "transition-[height] duration-300! ease-in-out",
        "data-ending-style:h-0 data-starting-style:h-0",
        className,
      )}
      {...props}
    />
  );
}
