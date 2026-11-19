"use client";

import { MenuIcon } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Content, Portal, Root, Trigger } from "radix-ui/dropdown-menu";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Button } from "@/components/base/button";
import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";
import { Separator } from "@/components/base/separator";

import { cn } from "@/lib/ui-utils";

import { menuItems, paths } from "@/data/menu-items";
import { metadata } from "@/data/metadata";

export function Header() {
  const pathname = usePathname();

  return (
    <FlexBox
      asChild
      align="top_center"
      overrides="space-between"
      className={cn(
        "bg-gray-1 border-gray-2 border-t-none sticky top-0 z-999 mx-auto w-200 min-w-80 rounded-b-lg border-x border-b shadow-lg",
        "max-[800px]:w-full max-[800px]:rounded-none max-[800px]:border-0 max-[800px]:border-b",
      )}>
      <header>
        <Link
          destination={{ type: "internal", path: paths.anasayfa }}
          className="w-fit shrink-0 rounded-bl-lg px-4 py-3 max-[800px]:rounded-none">
          <Image
            src="/images/logo.svg"
            className="size-8.5 shrink-0"
            alt="Logo"
            title="Logo"
            aria-label="Logo"
          />
        </Link>

        <FlexBox className="w-fit gap-3 p-3" align="center_right">
          <FlexBox asChild className="max-[650px]:hidden">
            <nav>
              {menuItems.map((item) => {
                const isCurrentPath: boolean =
                  item.path === paths.anasayfa
                    ? pathname === paths.anasayfa
                    : pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.key}
                    destination={{ type: "internal", path: item.path }}
                    asButton={{
                      variant: isCurrentPath ? "lightestButton" : "lightButton",
                      borderRadius: "smaller",
                    }}>
                    <item.icon /> <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </FlexBox>

          <Separator orientation="vertical" className="block h-6 w-px max-[650px]:hidden" />

          <FlexBox>
            <Link
              destination={{ type: "external", url: metadata.urls.github }}
              asButton={{ variant: "lightButton", borderRadius: "smaller", size: "icon" }}>
              <FaGithub /> <span className="sr-only">GitHub</span>
            </Link>

            <Link
              destination={{ type: "external", url: metadata.urls.linkedin }}
              asButton={{ variant: "lightButton", borderRadius: "smaller", size: "icon" }}>
              <FaLinkedin /> <span className="sr-only">LinkedIn</span>
            </Link>
          </FlexBox>

          <Separator orientation="vertical" className="hidden h-6 w-px max-[650px]:block" />

          <nav className="hidden max-[650px]:block">
            <Root data-slot="dropdown-menu">
              <Trigger
                data-slot="dropdown-menu-trigger"
                asChild
                className={cn(
                  "data-[state=open]:border",
                  "data-[state=open]:border-gray-3 data-[state=open]:hover:border-gray-4",
                  "data-[state=open]:bg-gray-2 data-[state=open]:hover:bg-gray-3",
                  "data-[state=open]:text-foreground-darker data-[state=open]:hover:text-foreground",
                )}>
                <Button variant="lightButton" size="icon" borderRadius="smaller">
                  <MenuIcon /> <span className="sr-only">Menü</span>
                </Button>
              </Trigger>

              <Portal>
                <FlexBox
                  asChild
                  direction="column"
                  align="top_left"
                  className="max-h-120 w-45 gap-1">
                  <Content
                    data-slot="dropdown-menu-content"
                    sideOffset={8}
                    align="end"
                    className="border-gray-2 bg-gray-1 z-999 rounded-lg border p-2 shadow-2xl shadow-black">
                    {menuItems.map((item) => {
                      const isCurrentPath: boolean =
                        item.path === paths.anasayfa
                          ? pathname === paths.anasayfa
                          : pathname.startsWith(item.path);

                      return (
                        <Link
                          key={item.key}
                          destination={{ type: "internal", path: item.path }}
                          asButton={{
                            variant: isCurrentPath ? "lightestButton" : "lightButton",
                            borderRadius: "smaller",
                          }}
                          className="w-full justify-start">
                          <item.icon /> {item.label}
                        </Link>
                      );
                    })}
                  </Content>
                </FlexBox>
              </Portal>
            </Root>
          </nav>
        </FlexBox>
      </header>
    </FlexBox>
  );
}
