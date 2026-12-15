export const paths = {
  homepage: "/",
  about: "/hakkimda",
  projects: "/projeler",
  articles: "/yazilar",
  library: "/kutuphane",
} as const;

export interface IMenuItem {
  key: string;
  label: string;
  path: (typeof paths)[keyof typeof paths];
}

export const menuItems: IMenuItem[] = [
  { key: "ana-sayfa", label: "Ana Sayfa", path: "/" },
  { key: "hakkimda", label: "Hakkımda", path: "/hakkimda" },
  { key: "projeler", label: "Projeler", path: "/projeler" },
  { key: "yazilar", label: "Yazılar", path: "/yazilar" },
  { key: "kutuphane", label: "Kütüphane", path: "/kutuphane" },
] as const;
