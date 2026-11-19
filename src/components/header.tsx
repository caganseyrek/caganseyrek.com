"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";
import { Separator } from "@/components/base/separator";

import { MobileMenu } from "@/components/mobile-menu";

import { cn, isCurrentPath } from "@/lib/utils";

import { menuItems, paths } from "@/data/menu-items";
import { metadata } from "@/data/metadata";

export function Header() {
  const pathname = usePathname();

  return (
    <FlexBox
      asChild
      align="center_left"
      overrides="space-between"
      className={cn(
        "bg-gray-1 border-gray-2 border-t-none sticky top-0 z-40 mx-auto w-200 min-w-80 rounded-b-lg border-x border-b shadow-lg",
        "max-[800px]:w-full max-[800px]:rounded-none max-[800px]:border-0 max-[800px]:border-b",
      )}>
      <header>
        <Link
          destination={{ type: "internal", path: paths.anasayfa }}
          className="w-fit shrink-0 rounded-bl-lg px-4 py-3.5 max-[800px]:rounded-none">
          <Image
            width={34}
            height={34}
            loading="eager"
            src="/images/logo.svg"
            className="h-auto w-auto shrink-0"
            alt="Logo"
            title="Logo"
            aria-label="Logo"
          />
        </Link>

        <FlexBox className="w-fit gap-3 p-3" align="center_right">
          <FlexBox asChild className="max-[650px]:hidden">
            <nav>
              {menuItems.map((item) => (
                <Link
                  key={item.key}
                  destination={{ type: "internal", path: item.path }}
                  asButton={{
                    variant: isCurrentPath(pathname, item.path) ? "lightestButton" : "lightButton",
                    borderRadius: "smaller",
                  }}>
                  <item.icon /> <span>{item.label}</span>
                </Link>
              ))}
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
            <MobileMenu currentPathname={pathname} />
          </nav>
        </FlexBox>
      </header>
    </FlexBox>
  );
}
