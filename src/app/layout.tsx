import { cn } from "cn";
import type { Metadata } from "next";
import { Domine, Inter, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "react-schemaorg";
import type { Person, WithContext } from "schema-dts";

import { FlexBox } from "@/components/ui/flexbox";

import { Header } from "@/components/header";

import { headTags, jsonLdData } from "@/data/metadata";

import type { IWrapper } from "@/types";

import "@/styles.css";

export const metadata: Metadata = {
  title: {
    template: "%s - Çağan Seyrek",
    default: "Full-Stack Geliştirici ve Bilgisayar Mühendisi - Çağan Seyrek",
  },
  ...headTags,
};

const inter = Inter({ subsets: ["latin"] });
const jetBrains_Mono = JetBrains_Mono({ subsets: ["latin"] });
const domine = Domine({ subsets: ["latin"] });

export default function RootLayout({ children }: Pick<IWrapper, "children">) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={cn(inter.className, jetBrains_Mono.className, domine.className)}>
      <head>
        <JsonLd<WithContext<Person>> item={jsonLdData} />
      </head>
      <body>
        <Header />
        <FlexBox align="top_left" direction="column" className="mx-auto max-w-202 gap-6 px-4 py-8">
          {children}
        </FlexBox>
      </body>
    </html>
  );
}
