import { cn } from "cn";
import type { Metadata } from "next";
import { Domine, Inter, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "react-schemaorg";
import type { Person, WithContext } from "schema-dts";

import { DefaultLayout } from "@/components/default-layout";

import { headTags, jsonLdData } from "@/data/metadata";

import type { IWrapperProps } from "@/types";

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

export default function RootLayout({ children }: Pick<IWrapperProps, "children">) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={cn(inter.className, jetBrains_Mono.className, domine.className, "m-0 p-0")}
      suppressHydrationWarning>
      <head>
        <JsonLd<WithContext<Person>> item={jsonLdData} />
        <script
          // oxlint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(() => {
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  let theme = "system";
  try {
    theme = localStorage.getItem("theme") ?? "system";
  } catch {}
  const selectedTheme = ["dark", "light", "system"].includes(theme) ? theme : "system";
  const isDark = selectedTheme === "dark" || (selectedTheme === "system" && mql.matches);
  document.documentElement.classList.toggle("dark", isDark);
})();`,
          }}
        />
      </head>
      <body className="text-foreground-muted bg-background m-0 w-dvw min-w-87.5 scroll-smooth font-sans text-[0.925rem] leading-[1.6]">
        <DefaultLayout>{children}</DefaultLayout>
      </body>
    </html>
  );
}
