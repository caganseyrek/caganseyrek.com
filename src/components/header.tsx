"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";
import { MenuIcon, XIcon } from "lucide-react";
import { default as Image } from "next/image";
import { usePathname } from "next/navigation";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "radix-ui/collapsible";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { FlexBox } from "@/components/ui/flexbox";
import { Link } from "@/components/ui/link";
import { Separator } from "@/components/ui/separator";

import { HeaderMenuItems } from "@/components/header-menu-items";

import { paths } from "@/data/menu";
import { metadata } from "@/data/metadata";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  return (
    <FlexBox
      as="child"
      align="top_center"
      direction="column"
      className={cn(
        "bg-background sticky top-0 z-40 gap-0 border-b transition-shadow ease-in-out",
        scrolled ? "shadow-lg" : "",
      )}>
      <Collapsible open={menuOpen} onOpenChange={setMenuOpen}>
        <FlexBox as="header" align="middle_left" className="max-w-222 justify-between p-4">
          <Link
            destination={{ type: "internal", path: paths.homepage }}
            className="text-foreground w-fit shrink-0 gap-3.5">
            <Image
              width={32}
              height={32}
              loading="eager"
              src="/images/logo.svg"
              className="size-8 shrink-0"
              alt="Logo"
              title="Logo"
              aria-label="Logo"
            />
            <span className="font-[Domine] text-[22px] font-medium tracking-tight">
              Çağan Seyrek
            </span>
          </Link>

          <CollapsibleTrigger asChild className="hidden gap-3 max-[768px]:inline-flex">
            <Button size="icon" aria-label="Menü">
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </Button>
          </CollapsibleTrigger>

          <FlexBox
            as="nav"
            align="middle_right"
            className="w-fit gap-4.5 text-[0.9rem] max-[768px]:hidden">
            <HeaderMenuItems pathname={pathname} />

            <Separator orientation="vertical" className="h-4.5 w-px" />

            <FlexBox align="middle_right" className="w-fit gap-4.5">
              <Link destination={{ type: "external", url: metadata.urls.github }}>
                <FaGithub className="size-4.5!" /> <span className="sr-only">GitHub</span>
              </Link>

              <Link destination={{ type: "external", url: metadata.urls.linkedin }}>
                <FaLinkedin className="size-4.5!" /> <span className="sr-only">LinkedIn</span>
              </Link>
            </FlexBox>
          </FlexBox>
        </FlexBox>

        <CollapsibleContent
          className={cn(
            "hidden max-[768px]:block",
            "w-full overflow-hidden",
            "data-[state=closed]:animate-collapsible-up",
            "data-[state=open]:animate-collapsible-down",
          )}>
          <FlexBox className="bg-background border-t p-3" as="nav" direction="column">
            <HeaderMenuItems
              pathname={pathname}
              linkProps={{
                asButton: { variant: "ghost" },
                className: "w-full justify-start",
              }}
            />

            <Separator decorative />

            <Link
              destination={{ type: "external", url: metadata.urls.github }}
              asButton={{ variant: "ghost" }}
              className="w-full justify-start">
              <FaGithub className="size-4.5!" /> GitHub Profilim
            </Link>

            <Link
              destination={{ type: "external", url: metadata.urls.linkedin }}
              asButton={{ variant: "ghost" }}
              className="w-full justify-start">
              <FaLinkedin className="size-4.5!" /> LinkedIn Profilim
            </Link>
          </FlexBox>
        </CollapsibleContent>
      </Collapsible>
    </FlexBox>
  );
}
