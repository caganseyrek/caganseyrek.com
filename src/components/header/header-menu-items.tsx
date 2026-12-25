import { cn } from "cn";

import type { TButtonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

import { isCurrentPath } from "@/lib/utils";

import { menuItems } from "@/data/menu";

interface IHeaderMenuItemsProps {
  pathname: string;
  linkProps?: {
    asButton?: boolean | TButtonVariants;
    className?: string;
  };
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
            isCurrentPath(pathname, item.path) && "text-primary hover:text-primary-hover",
            linkProps?.className,
          )}
          asButton={linkProps?.asButton ?? false}>
          {item.label}
        </Link>
      ))}
    </>
  );
}
