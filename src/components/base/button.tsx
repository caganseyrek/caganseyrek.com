import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Root } from "radix-ui/slot";

import { cn } from "@/lib/ui-utils";

const buttonVariants = cva(
  cn(
    "inline-flex items-center justify-center gap-2 rounded-lg transition-colors shrink-0",
    "cursor-pointer whitespace-nowrap text-sm font-medium",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:ring-white/35 focus-visible:ring-1 focus-visible:outline-hidden",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ),
  {
    variants: {
      variant: {
        default: cn(
          "border",
          "border-gray-2 hover:border-gray-3!",
          "bg-gray-1 hover:bg-gray-2",
          "text-foreground-darker hover:text-foreground",
        ),
        lightButton: cn(
          "border",
          "border-gray-3 hover:border-gray-4",
          "bg-gray-2 hover:bg-gray-3",
          "text-foreground-darker hover:text-foreground",
        ),
        lightestButton: cn(
          "border",
          "border-gray-4 hover:border-gray-5",
          "bg-gray-3 hover:bg-gray-4",
          "text-foreground-darker hover:text-foreground",
        ),
        ghost: "hover:bg-gray-1 text-foreground-darker hover:text-foreground",
        ghostLighter: "hover:bg-gray-2 text-foreground-darker hover:text-foreground",
        unstyled: null,
      },
      size: {
        default: "h-8.5 min-h-8.5 px-2.5 py-1.5",
        icon: "size-8.5",
      },
      borderRadius: {
        default: "",
        smaller: "rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      borderRadius: "default",
    },
  },
);

export type TButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  borderRadius,
  asChild = false,
  ...props
}: ComponentProps<"button"> & TButtonVariants & { asChild?: boolean }) {
  const Component = asChild ? Root : "button";
  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size, borderRadius }), className)}
      {...props}
    />
  );
}
