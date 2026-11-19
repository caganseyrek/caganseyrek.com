import { Suspense } from "react";

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { FlexBox } from "@/components/base/flexbox";

import { Header } from "@/components/header";

import { cn } from "@/lib/ui-utils";

import { headTags } from "@/data/metadata";

import "@/styles.css";
import type { IWrapper } from "@/types";

export const metadata: Metadata = {
  title: {
    template: "%s - Çağan Seyrek",
    default: "Full-Stack Geliştirici ve Bilgisayar Mühendisi - Çağan Seyrek",
  },
  ...headTags,
};

const inter = Inter({ subsets: ["latin"] });
const jetBrains_Mono = JetBrains_Mono({ subsets: ["latin"] });

export default function RootLayout({ children }: Pick<IWrapper, "children">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(inter.className, jetBrains_Mono.className)}>
      <head>
        <script type="application/ld+json"></script>
      </head>
      <body className="bg-gray-0 text-foreground-darker m-0 min-w-87.5 scroll-smooth font-sans text-sm">
        <Suspense
          fallback={
            <FlexBox className="bg-gray-1 border-gray-2 border-t-none sticky top-0 mx-auto w-210 min-w-80 rounded-b-lg border" />
          }>
          <Header />
        </Suspense>

        <FlexBox
          direction="column"
          align="top_left"
          className="mx-auto max-w-200 min-w-80 gap-6 px-3 pt-6 pb-12">
          {children}
        </FlexBox>
      </body>
    </html>
  );
}
