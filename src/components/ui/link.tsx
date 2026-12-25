import type { ComponentProps } from "react";

import { cva, VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { default as NextLink } from "next/link";

import { buttonVariants, type TButtonVariants } from "@/components/ui/button";

export const linkVariants = cva(
  [
    "inline-flex items-center justify-center gap-1.5",
    "whitespace-nowrap outline-none select-none transition-colors",
    "focus-visible:border-ring! focus-visible:ring-3 focus-visible:ring-ring/50",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        default: "text-foreground-muted hover:text-foreground",
        primary: "text-primary! hover:text-primary-hover!",
        primaryOnHover: "text-foreground-muted hover:text-primary!",
      },
      underline: {
        true: "underline decoration-transparent hover:decoration-primary-hover",
        false: null,
      },
    },
    defaultVariants: {
      variant: "default",
      underline: false,
    },
  },
);

export type TLinkDestinationProps =
  { type: "internal"; path: string } | { type: "external"; url: string };

interface ILinkProps
  extends Omit<ComponentProps<typeof NextLink>, "href">, VariantProps<typeof linkVariants> {
  destination: { type: "internal"; path: string } | { type: "external"; url: string };
  asButton?: boolean | TButtonVariants;
}

export function Link(props: ILinkProps) {
  const { destination: link, className, asButton, variant, underline, ...nextLinkProps } = props;

  return (
    <NextLink
      {...nextLinkProps}
      {...(link.type === "external" && { target: "_blank", rel: "noopener noreferrer nofollow" })}
      href={link.type === "internal" ? link.path : link.url}
      className={cn(
        asButton
          ? buttonVariants(typeof asButton !== "boolean" ? asButton : undefined)
          : linkVariants({ variant, underline }),
        className,
      )}
    />
  );
}
