import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Root } from "radix-ui/slot";

export const buttonVariants = cva(
  cn(
    "inline-flex items-center justify-center gap-1.5 transition-colors shrink-0",
    "cursor-pointer whitespace-nowrap text-sm font-medium",
    "disabled:pointer-events-none disabled:opacity-50",
  ),
  {
    variants: {
      variant: {
        default:
          "bg-container hover:bg-container-hover border hover:border-border-hover! hover:text-foreground",
        ghost: "hover:bg-container hover:text-foreground",
        codeBlockButton: "hover:bg-codeblock-button-bg hover:text-foreground",
        codeBlockButtonToggled:
          "bg-codeblock-button-bg hover:bg-codeblock-button-toggled-bg hover:text-foreground",
        unstyled: null,
      },
      size: {
        default: "h-9 min-h-9 px-3",
        icon: "size-9",
        unsized: "",
      },
      rounded: {
        default: "rounded-xl",
        small: "rounded-lg",
        none: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
    },
  },
);

export type TButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  rounded,
  asChild = false,
  ...props
}: ComponentProps<"button"> & TButtonVariants & { asChild?: boolean }) {
  const Component = asChild ? Root : "button";
  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size, rounded }), className)}
      {...props}
    />
  );
}
