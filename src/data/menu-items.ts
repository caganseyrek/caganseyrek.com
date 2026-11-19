import { BookOpenIcon, BoxesIcon, HomeIcon } from "lucide-react";

import type { TIcon } from "@/types";

export const paths = {
  anasayfa: "/",
  projeler: "/projeler",
  kutuphane: "/kutuphane",
} as const;

export interface IMenuItem {
  key: string;
  label: string;
  path: (typeof paths)[keyof typeof paths];
  icon: TIcon;
}

export const menuItems: IMenuItem[] = [
  {
    key: "ana-sayfa",
    label: "Ana Sayfa",
    path: "/",
    icon: HomeIcon,
  },
  {
    key: "projeler",
    label: "Projeler",
    path: "/projeler",
    icon: BoxesIcon,
  },
  {
    key: "kutuphane",
    label: "Kütüphane",
    path: "/kutuphane",
    icon: BookOpenIcon,
  },
] as const;
