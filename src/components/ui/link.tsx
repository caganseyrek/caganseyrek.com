import type { ComponentProps } from "react";

import { cva, VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { default as NextLink } from "next/link";

import { buttonVariants, type TButtonVariants } from "@/components/ui/button";

export const linkVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "text-foreground-darker hover:text-foreground",
        primary: "text-primary! hover:text-primary-lighter!",
      },
      underline: {
        true: "underline decoration-transparent hover:decoration-primary-lighter",
        false: "",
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
  const { destination: dest, className, asButton, variant, underline, ...nextLinkProps } = props;

  return (
    <NextLink
      {...nextLinkProps}
      {...(dest.type === "external" && { target: "_blank", rel: "noopener noreferrer nofollow" })}
      href={dest.type === "internal" ? dest.path : dest.url}
      className={cn(
        asButton
          ? buttonVariants(typeof asButton !== "boolean" ? asButton : undefined)
          : linkVariants({ variant, underline }),
        className,
      )}
    />
  );
}
