"use client";

import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function InputGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "bg-input/30 group/input-group",
        "relative flex h-9 w-full min-w-0 items-center rounded-xl border transition-colors outline-none",
        "has-disabled:[&:not(:has([popover]_:disabled))]:bg-input/50",
        "dark:has-disabled:[&:not(:has([popover]_:disabled))]:bg-input/80",
        "has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:border-ring!",
        "has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-ring/50",
        "has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:border-destructive!",
        "has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/20",
        "dark:has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/40",
        "in-data-[slot=combobox-content]:focus-within:border-inherit!",
        "in-data-[slot=combobox-content]:focus-within:ring-0",
        "has-[>[data-align=block-end]]:h-auto",
        "has-[>[data-align=block-end]]:flex-col",
        "has-[>[data-align=block-start]]:h-auto",
        "has-[>[data-align=block-start]]:flex-col",
        "has-[>textarea]:h-auto",
        "has-disabled:[&:not(:has([popover]_:disabled))]:opacity-50",
        "has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-3",
        "has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-3",
        "has-[>[data-align=block-end]]:[&>input]:pt-3",
        "has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=inline-end]]:[&>input]:pr-1.5",
        "has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        "inline-end": "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

type TButtonAddonProps = { addonType: "button" } & ComponentProps<typeof Button>;
type TTextAddonProps = { addonType: "text" } & ComponentProps<"span">;

type TInputGroupAddonProps = VariantProps<typeof inputGroupAddonVariants> &
  (TButtonAddonProps | TTextAddonProps);

export function InputGroupAddon({ align = "inline-start", ...props }: TInputGroupAddonProps) {
  return (
    // oxlint-disable-next-line
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }))}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}>
      {props.addonType === "button" ? (
        <InputGroupButtonAddon {...props} />
      ) : (
        <InputGroupTextAddon {...props} />
      )}
    </div>
  );
}

function InputGroupButtonAddon({ addonType: _, ...props }: TButtonAddonProps) {
  return <Button type={props.type} variant={props.variant} {...props} />;
}

function InputGroupTextAddon({ addonType: _, ...props }: TTextAddonProps) {
  return (
    <span
      className={cn(
        "text-muted-foreground flex items-center gap-2",
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      )}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}
