"use client";

import { useEffect, useState } from "react";

import { MenuIcon, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { FlexBox } from "@/components/ui/flexbox";
import { TooltipProvider } from "@/components/ui/tooltip";

import { HeaderLogo } from "@/components/header/header-logo";
import { HeaderMenuItems } from "@/components/header/header-menu-items";
import { HeaderProfileLinks } from "@/components/header/header-profile-links";
import { HeaderThemeSwitcher } from "@/components/header/header-theme-switcher";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  return (
    <Collapsible
      open={menuOpen}
      onOpenChange={setMenuOpen}
      render={<FlexBox align="top_center" direction="column" />}
      className="bg-background sticky top-0 z-40 gap-0 border-b">
      {/* Main Header */}
      <FlexBox as="header" align="middle_left" className="max-w-222 justify-between p-4">
        <HeaderLogo />

        <FlexBox
          align="middle_right"
          className="w-fit gap-5 max-[768px]:flex-row-reverse max-[768px]:gap-2">
          <CollapsibleTrigger
            render={
              <Button size="icon" aria-label="Menü">
                {menuOpen ? <XIcon /> : <MenuIcon />}
              </Button>
            }
            className="hidden gap-3 max-[768px]:inline-flex"
          />

          <FlexBox
            as="nav"
            align="middle_right"
            className="w-fit gap-5 text-[0.9rem] max-[768px]:hidden">
            <HeaderMenuItems pathname={pathname} />
          </FlexBox>

          <TooltipProvider>
            <FlexBox>
              <FlexBox align="middle_right" className="w-fit gap-0 max-[768px]:hidden">
                <HeaderProfileLinks />
              </FlexBox>

              <HeaderThemeSwitcher />
            </FlexBox>
          </TooltipProvider>
        </FlexBox>
      </FlexBox>

      {/* Collapsible for mobile */}
      <CollapsibleContent className="hidden w-full max-[768px]:block">
        <FlexBox as="nav" direction="column" className="bg-container/35 gap-3 border-t p-3">
          <HeaderMenuItems
            pathname={pathname}
            linkProps={{
              asButton: { variant: "containerItem" },
              className: "w-full justify-start",
            }}
          />
        </FlexBox>
      </CollapsibleContent>
    </Collapsible>
  );
}
