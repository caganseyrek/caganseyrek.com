"use client";

import { cn } from "cn";
import { usePathname } from "next/navigation";

import { FlexBox } from "@/components/ui/flexbox";

import { Header } from "@/components/header/header";

import { ThemeProvider } from "@/context/theme-context";

import { paths } from "@/data/menu";

import type { IWrapperProps } from "@/types";

export function DefaultLayout({ children }: Pick<IWrapperProps, "children">) {
  const pathname = usePathname();
  const isArticlePage = pathname.startsWith(`${paths.articles}/`);

  return (
    <ThemeProvider>
      <Header />

      <FlexBox
        align="top_left"
        direction="column"
        className={cn("mx-auto gap-6 px-4 py-8", isArticlePage ? "max-w-220" : "max-w-202")}>
        {children}
      </FlexBox>
    </ThemeProvider>
  );
}
