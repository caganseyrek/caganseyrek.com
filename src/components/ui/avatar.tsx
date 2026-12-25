"use client";

import type { ReactNode } from "react";

import { Avatar as AvatarComponent } from "@base-ui/react/avatar";
import { cn } from "cn";

interface IAvatarProps extends AvatarComponent.Image.Props {
  size?: "default" | "sm" | "lg";
  fallback: string;
  badgeClassNames?: string;
}

export function Avatar({ className, size = "default", badgeClassNames, ...props }: IAvatarProps) {
  return (
    <AvatarComponent.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none",
        "data-[size=lg]:size-10 data-[size=sm]:size-6",

        "after:border-border after:absolute after:inset-0 after:rounded-full after:border",
        "after:mix-blend-darken dark:after:mix-blend-lighten",
        className,
      )}>
      <AvatarComponent.Image
        data-slot="avatar-image"
        className="aspect-square size-full rounded-full object-cover"
        {...props}
      />

      <AvatarComponent.Fallback
        data-slot="avatar-fallback"
        className={cn(
          "bg-background text-foreground-muted flex size-full items-center justify-center rounded-full text-sm",
          "group-data-[size=sm]/avatar:text-xs",
        )}
      />

      {badgeClassNames && (
        <span
          data-slot="avatar-badge"
          className={cn(
            "bg-primary ring-background bg-blend-color",
            "inline-flex items-center justify-center rounded-full",
            "absolute right-0 bottom-0 z-10 ring-2 select-none",
            "group-data-[size=sm]/avatar:size-2",
            "group-data-[size=sm]/avatar:[&>svg]:hidden",

            "group-data-[size=default]/avatar:size-2.5",
            "group-data-[size=default]/avatar:[&>svg]:size-2",

            "group-data-[size=lg]/avatar:size-3",
            "group-data-[size=lg]/avatar:[&>svg]:size-2",
            badgeClassNames,
          )}
        />
      )}
    </AvatarComponent.Root>
  );
}

interface IAvatarGroupProps {
  avatars: ({ key: string } & Omit<IAvatarProps, "badge">)[];
  last?: ReactNode;
}

export function AvatarGroup({ avatars, last }: IAvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2",
        "*:data-[slot=avatar]:ring-background *:data-[slot=avatar]:ring-2",
      )}>
      {avatars.map(({ key, ...avatarProps }) => (
        <Avatar key={key} {...avatarProps} />
      ))}

      {last && (
        <div
          data-slot="avatar-group-count"
          className={cn(
            "bg-container ring-background [&>svg]:size-4",
            "relative flex size-8 shrink-0 items-center justify-center rounded-full text-sm ring-2",

            "group-has-data-[size=lg]/avatar-group:[&>svg]:size-5",
            "group-has-data-[size=lg]/avatar-group:size-10",
            "group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
            "group-has-data-[size=sm]/avatar-group:size-6",
          )}>
          {last}
        </div>
      )}
    </div>
  );
}
