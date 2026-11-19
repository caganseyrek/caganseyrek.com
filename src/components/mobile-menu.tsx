import { useState } from "react";

import { MenuIcon } from "lucide-react";
import { Content, Portal, Root, Trigger } from "radix-ui/dropdown-menu";

import { Button } from "@/components/base/button";
import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";

import { cn, isCurrentPath } from "@/lib/utils";

import { menuItems } from "@/data/menu-items";

interface IMobileMenu {
  currentPathname: string;
}

export function MobileMenu({ currentPathname }: IMobileMenu) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Root data-slot="dropdown-menu" open={open} onOpenChange={setOpen}>
      <Trigger
        data-slot="dropdown-menu-trigger"
        className="data-[state=open]:border-gray-4 data-[state=open]:bg-gray-3 data-[state=open]:text-foreground"
        asChild>
        <Button variant="lightButton" size="icon" borderRadius="smaller">
          <MenuIcon /> <span className="sr-only">Menü</span>
        </Button>
      </Trigger>

      <Portal>
        <FlexBox asChild direction="column" align="top_left" className="max-h-120 w-45 gap-1">
          <Content
            data-slot="dropdown-menu-content"
            sideOffset={8}
            align="end"
            className={cn(
              "border-gray-2 bg-gray-1 z-50 rounded-lg border p-2 shadow-2xl shadow-black",
              "slide-in-from-top-2 duration-100",
              "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
              "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            )}>
            <div className="text-foreground p-1 font-medium tracking-tight">Menü</div>
            {menuItems.map((item) => (
              <Link
                key={item.key}
                destination={{ type: "internal", path: item.path }}
                asButton={{
                  variant: isCurrentPath(currentPathname, item.path)
                    ? "lightestButton"
                    : "lightButton",
                  borderRadius: "smaller",
                }}
                className="w-full justify-start"
                onClick={() => setOpen((prev) => !prev)}>
                <item.icon /> {item.label}
              </Link>
            ))}
          </Content>
        </FlexBox>
      </Portal>
    </Root>
  );
}
