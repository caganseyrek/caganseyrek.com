"use client";

import type { ComponentProps } from "react";

import { Input as InputComponent } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const inputVariants = cva(
  [
    "bg-input/30 h-9 w-full min-w-0 border px-2.5 py-1",
    "transition-colors outline-none",

    "file:text-foreground file:inline-flex file:h-6 file:border-0",
    "file:bg-transparent file:text-sm file:font-medium",

    "focus-visible:border-ring! focus-visible:ring-ring/50 focus-visible:ring-3",

    "disabled:pointer-events-none",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",

    "aria-invalid:ring-3",
    "aria-invalid:border-destructive!",
    "aria-invalid:ring-destructive/20",
    "dark:aria-invalid:ring-destructive/40",
  ],
  {
    variants: {
      rounded: {
        default: "rounded-xl",
        small: "rounded-lg",
        none: null,
      },
    },
    defaultVariants: {
      rounded: "default",
    },
  },
);

export function Input({
  className,
  rounded,
  ...props
}: InputComponent.Props & VariantProps<typeof inputVariants>) {
  return <InputComponent className={cn(inputVariants({ rounded }), className)} {...props} />;
}

export function Textarea({
  className,
  rounded,
  ...props
}: ComponentProps<"textarea"> & VariantProps<typeof inputVariants>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(inputVariants({ rounded }), "max-h-100 min-h-20 p-2.5", className)}
      {...props}
    />
  );
}
