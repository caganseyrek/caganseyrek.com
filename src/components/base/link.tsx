import type { ComponentProps } from "react";

import { default as NextLink } from "next/link";

import { Button, type TButtonVariants } from "@/components/base/button";

import { cn } from "@/lib/utils";

export type TLinkDestination =
  | {
      type: "internal";
      path: string;
    }
  | {
      type: "external";
      url: string;
    };

interface ILinkProps extends Omit<ComponentProps<typeof NextLink>, "href" | "target" | "rel"> {
  asButton?: TButtonVariants | true;
  destination: TLinkDestination;
}

export function Link(linkProps: ILinkProps) {
  const { destination, asButton, className, ...nextLinkProps } = linkProps;

  const linkComponent = (
    <NextLink
      href={destination.type === "internal" ? destination.path : destination.url}
      {...(destination.type === "external" && {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
      })}
      className={cn(
        "focus-visible:ring-1 focus-visible:ring-white/35 focus-visible:outline-hidden",
        !asButton &&
          "hover:text-foreground text-sm transition-colors duration-150 ease-in-out hover:underline",
        className,
      )}
      {...nextLinkProps}
    />
  );

  return asButton ? (
    <Button {...(typeof asButton === "object" ? asButton : {})} asChild>
      {linkComponent}
    </Button>
  ) : (
    linkComponent
  );
}
