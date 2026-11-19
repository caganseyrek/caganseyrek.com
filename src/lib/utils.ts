import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { paths } from "@/data/menu-items";
import { resources } from "@/data/resources";

import type { IResource } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isCurrentPath(currentPathname: string, menuItemPath: string) {
  return menuItemPath === paths.anasayfa
    ? currentPathname === paths.anasayfa
    : currentPathname.startsWith(menuItemPath);
}

export const getResource = {
  all: resources,

  byPathKey: (pathKey: string): IResource | null => {
    return resources.find((resource) => resource.pathKey === pathKey) ?? null;
  },

  titleByPathKey: (pathKey: string): string | null => {
    return getResource.byPathKey(pathKey)?.title ?? null;
  },
};
