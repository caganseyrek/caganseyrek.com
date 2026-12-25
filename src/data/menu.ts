export const paths = {
  homepage: "/",
  projects: "/projeler",
  articles: "/yazilar",
  about: "/hakkimda",
} as const;

export interface IMenuItem {
  key: string;
  label: string;
  path: (typeof paths)[keyof typeof paths];
}

export const menuItems: IMenuItem[] = [
  { key: "ana-sayfa", label: "Ana Sayfa", path: "/" },
  { key: "projeler", label: "Projeler", path: "/projeler" },
  { key: "yazilar", label: "Yazılar", path: "/yazilar" },
  { key: "hakkimda", label: "Hakkımda", path: "/hakkimda" },
] as const;
