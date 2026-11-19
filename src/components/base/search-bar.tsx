import type { ComponentProps } from "react";

import { SearchIcon, XIcon } from "lucide-react";

import { Button } from "@/components/base/button";
import { FlexBox } from "@/components/base/flexbox";

import { cn } from "@/lib/ui-utils";

type TInputProps = Omit<ComponentProps<"input">, "placeholder"> &
  Required<Pick<ComponentProps<"input">, "placeholder">> & { onClear: () => void };

export function SearchBar({ className, type, placeholder, onClear, ...inputProps }: TInputProps) {
  return (
    <FlexBox
      align="center_left"
      className={cn(
        "border-gray-2 h-10 gap-0 rounded-lg border",
        "focus-within:ring-1 focus-within:ring-white/35 focus-within:outline-hidden",
        className,
      )}>
      <div className="flex h-10 w-9 shrink-0 items-center justify-center">
        <SearchIcon className="size-4 shrink-0" />
      </div>
      <input
        data-slot="input"
        type={type}
        placeholder={placeholder}
        className={cn(
          "peer h-10 w-full min-w-0",
          "text-foreground bg-transparent text-sm transition-colors outline-none",
          "placeholder:text-muted-foreground",
          "disabled:bg-input/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        )}
        {...inputProps}
      />
      <Button
        variant="unstyled"
        size="icon"
        className="hover:text-foreground invisible size-10 shrink-0 rounded-[9px] rounded-l-none peer-not-placeholder-shown:visible"
        onClick={onClear}>
        <XIcon />
      </Button>
    </FlexBox>
  );
}
