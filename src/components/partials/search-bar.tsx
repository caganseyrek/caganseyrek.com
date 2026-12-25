import type { ComponentProps } from "react";

import { SearchIcon } from "lucide-react";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

interface ISearchBarProps extends Omit<ComponentProps<"input">, "placeholder"> {
  placeholder: string;
}

export function SearchBar({ className, placeholder, ...props }: ISearchBarProps) {
  return (
    <InputGroup className={className}>
      <InputGroupAddon addonType="text">
        <SearchIcon className="size-4 shrink-0" />
      </InputGroupAddon>
      <InputGroupInput placeholder={placeholder} {...props} />
    </InputGroup>
  );
}
