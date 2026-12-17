"use client";

import { cn } from "cn";

import type { TButtonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

import { menuItems, paths } from "@/data/menu";

interface IHeaderMenuItemsProps {
  pathname: string;
  linkProps?: {
    asButton?: boolean | TButtonVariants;
    className?: string;
  };
}

function isCurrentPath(currentPathname: string, menuItemPath: string) {
  return menuItemPath === paths.homepage
    ? currentPathname === paths.homepage
    : currentPathname.startsWith(menuItemPath);
}

export function HeaderMenuItems({ pathname, linkProps }: IHeaderMenuItemsProps) {
  return (
    <>
      {menuItems.map((item) => (
        <Link
          key={item.key}
          destination={{ type: "internal", path: item.path }}
          className={cn(
            "font-medium",
            isCurrentPath(pathname, item.path) && "text-primary hover:text-primary-lighter",
            linkProps?.className,
          )}
          asButton={linkProps?.asButton ?? false}>
          {item.label}
        </Link>
      ))}
    </>
  );
}
