import { CssKitiPage } from "@/components/resources/css-kiti";
import { IcindekilerOlusturucuPage } from "@/components/resources/icindekiler-olusturucu";
import { PrettierYapilandirmasiPage } from "@/components/resources/prettier-yapilandirmasi";
import { ValidasyonYardimcisiPage } from "@/components/resources/validasyon-yardimcisi";

import type { IResource } from "@/types";

export const resources: IResource[] = [
  {
    title: "CSS Kiti",
    description:
      "Form, tablo, buton, kutu ve tipografi stillerini bir araya getiren kapsamlı bir CSS kiti",
    pathKey: "css-kiti",
    type: "Arayüz Bileşeni",
    stack: ["CSS"],
    pageContent: CssKitiPage,
  },
  {
    title: "Validasyon Yardımcısı",
    description: "Farklı veri türleri için hazır Zod doğrulama şemaları oluşturan yardımcı sınıf",
    pathKey: "validasyon-yardimcisi",
    type: "Yardımcı Kod",
    stack: ["TypeScript"],
    pageContent: ValidasyonYardimcisiPage,
  },
  {
    title: "İçindekiler Oluşturucu",
    description:
      "Markdown başlıklarını hiyerarşik bir İçindekiler (Table of Contents) ağacına dönüştüren araç",
    pathKey: "icindekiler-olusturucu",
    type: "Yardımcı Kod",
    stack: ["TypeScript", "Node.js"],
    pageContent: IcindekilerOlusturucuPage,
  },
  {
    title: "Prettier Yapılandırması",
    description: "Kod biçimlendirmesini tutarlı hâle getirmek için hazır yapılandırma",
    pathKey: "prettier-yapilandirmasi",
    type: "Yapılandırma",
    stack: ["TypeScript", "JavaScript"],
    pageContent: PrettierYapilandirmasiPage,
  },
];
