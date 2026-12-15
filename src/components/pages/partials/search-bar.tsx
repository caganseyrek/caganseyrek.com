import type { ComponentProps } from "react";

import { cn } from "cn";
import { SearchIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";

interface ISearchBarProps extends Omit<ComponentProps<"input">, "placeholder"> {
  placeholder: string;
}

export function SearchBar({ className, placeholder, ...inputProps }: ISearchBarProps) {
  return (
    <FlexBox
      align="middle_left"
      className={cn("border-gray-2 h-10 gap-0 rounded-xl border", className)}>
      <FlexBox align="middle_center" className="h-10 w-9 shrink-0">
        <SearchIcon className="size-4 shrink-0" />
      </FlexBox>

      <input
        data-slot="input"
        placeholder={placeholder}
        className={cn(
          "peer h-10 w-full min-w-0",
          "text-foreground bg-transparent text-sm transition-colors outline-none",
          "placeholder:text-muted-foreground",
          "disabled:bg-input/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        )}
        {...inputProps}
      />
    </FlexBox>
  );
}
