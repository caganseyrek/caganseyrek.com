import type { ReactNode } from "react";

import { Accordion as AccordionComponent } from "@base-ui/react/accordion";
import { cn } from "cn";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface IAccordionProps extends AccordionComponent.Root.Props {
  highlightOpen?: boolean;
  items: {
    value: string;
    triggerLabel: string;
    content: ReactNode;
  }[];
}

export function Accordion({ highlightOpen, className, items, ...props }: IAccordionProps) {
  return (
    <AccordionComponent.Root
      className={cn("flex w-full flex-col rounded-xl border", className)}
      {...props}>
      {items.map((item) => (
        <AccordionComponent.Item
          key={item.value}
          value={item.value}
          className={cn(
            "not-last:border-b first:rounded-t-[11px] last:rounded-b-[11px]",
            highlightOpen && "data-open:bg-container/50",
          )}>
          <AccordionComponent.Header className="flex">
            <AccordionComponent.Trigger
              render={<Button variant="unstyled" />}
              className={cn(
                "group/accordion-trigger transition-all outline-none",
                "underline decoration-transparent hover:decoration-inherit",
                "text-foreground w-full flex-1 justify-between rounded-none!",
                "focus-visible:ring-ring/50 focus-visible:after:border-ring focus-visible:ring-3",
                "aria-disabled:pointer-events-none aria-disabled:opacity-50",
              )}>
              {item.triggerLabel}

              <ChevronDownIcon className="ml-auto group-aria-expanded/accordion-trigger:rotate-180" />
            </AccordionComponent.Trigger>
          </AccordionComponent.Header>

          <AccordionComponent.Panel
            className={cn(
              "data-open:animate-accordion-down data-closed:animate-accordion-up overflow-hidden",
            )}>
            <div
              className={cn(
                "h-(--accordion-panel-height) px-2.5 pt-1.5 pb-4.5",
                "data-ending-style:h-0 data-starting-style:h-0",
              )}>
              {item.content}
            </div>
          </AccordionComponent.Panel>
        </AccordionComponent.Item>
      ))}
    </AccordionComponent.Root>
  );
}
