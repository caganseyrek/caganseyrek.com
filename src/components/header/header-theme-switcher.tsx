"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { useTheme } from "@/hooks/use-theme";

const LABEL = "Temayı değiştir" as const;

export function HeaderThemeSwitcher() {
  const { Icon, cycleToNextTheme } = useTheme();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button size="icon" onClick={cycleToNextTheme}>
            <Icon /> <span className="sr-only">{LABEL}</span>
          </Button>
        }
      />
      <TooltipContent sideOffset={15}>{LABEL}</TooltipContent>
    </Tooltip>
  );
}
