"use client";

import { Fragment, useMemo, useState } from "react";

import { CheckIcon, FilterIcon, FilterXIcon } from "lucide-react";
import type { CheckedState } from "radix-ui/checkbox";
import {
  CheckboxItem,
  Content,
  Group,
  ItemIndicator,
  Label,
  Portal,
  Root,
  Separator,
  Trigger,
} from "radix-ui/dropdown-menu";

import { Button } from "@/components/base/button";
import { FlexBox } from "@/components/base/flexbox";
import { SearchBar } from "@/components/base/search-bar";

import { cn } from "@/lib/utils";

import type { TIcon } from "@/types";

interface IDropdownFilterGroupItem {
  key: string;
  label: string;
  icon?: TIcon | undefined;
  checked: CheckedState;
  onCheckedChange: (checked: boolean) => void;
}

interface IDropdownFilterGroup {
  key: string;
  name: string;
  items: IDropdownFilterGroupItem[];
}

interface IFilterDropdownProps {
  filterGroups: IDropdownFilterGroup[];
  options: {
    searchPlaceholder: string;
    activeFilterCount: number;
    onClearFilters: () => void;
  };
}

export function FilterDropdown({
  filterGroups,
  options: { searchPlaceholder, activeFilterCount, onClearFilters },
}: IFilterDropdownProps) {
  const [query, setQuery] = useState<string>("");

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return filterGroups;

    return filterGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.label.toLowerCase().includes(normalizedQuery)),
      }))
      .filter((group) => group.items.length > 0);
  }, [filterGroups, query]);

  return (
    <Root
      data-slot="dropdown-menu"
      onOpenChange={(open) => {
        if (!open) setQuery("");
      }}>
      <Trigger
        data-slot="dropdown-menu-trigger"
        asChild
        className={cn(
          "data-[state=open]:border",
          "data-[state=open]:border-gray-3 data-[state=open]:hover:border-gray-4",
          "data-[state=open]:bg-gray-2 data-[state=open]:hover:bg-gray-3",
          "data-[state=open]:text-foreground-darker data-[state=open]:hover:text-foreground",
        )}>
        <Button className="h-10 items-center">
          <FilterIcon />{" "}
          <span>
            {activeFilterCount > 0 ? (
              <>
                <span className="font-mono!">{activeFilterCount}</span> Filtre Uygulandı
              </>
            ) : (
              "Filtreler"
            )}
          </span>
        </Button>
      </Trigger>

      <Portal>
        <Content
          data-slot="dropdown-menu-content"
          sideOffset={4}
          align="end"
          className={cn(
            "border-gray-2 bg-gray-1 z-30 min-w-55 rounded-lg border shadow-2xl shadow-black",
            "slide-in-from-top-2 duration-100",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            "max-h-(--radix-dropdown-menu-content-available-height)",
            "w-(--radix-dropdown-menu-trigger-width)",
          )}>
          <FlexBox direction="column" align="top_left" className="max-h-120 gap-2">
            <div className="w-full px-2 pt-2">
              <SearchBar
                className="border-gray-3 rounded-sm"
                placeholder={searchPlaceholder ?? "Filtrelerde arayın..."}
                onClear={() => setQuery("")}
                value={query}
                onChange={(event) => setQuery(String(event.currentTarget.value))}
                onKeyDown={(event) => event.stopPropagation()}
              />
            </div>

            <FlexBox
              direction="column"
              align="top_left"
              className="max-h-[calc(var(--radix-dropdown-menu-content-available-height)-106px)] w-full overflow-auto px-2">
              {filteredGroups.length > 0 ? (
                filteredGroups.map((group, index) => (
                  <Fragment key={group.key}>
                    {index !== 0 && (
                      <Separator
                        data-slot="dropdown-menu-separator"
                        className="bg-gray-2 h-px w-full shrink-0 rounded-lg"
                      />
                    )}

                    <Group data-slot="dropdown-menu-group" className="w-full">
                      <Label
                        data-slot="dropdown-menu-label"
                        className="text-foreground px-1.5 py-1 text-xs font-medium data-inset:pl-7">
                        {group.name}
                      </Label>

                      {group.items.map((item) => (
                        <Button
                          asChild
                          key={item.key}
                          variant="ghostLighter"
                          borderRadius="smaller"
                          className="w-full justify-between outline-0">
                          <CheckboxItem
                            data-slot="dropdown-menu-checkbox-item"
                            checked={item.checked}
                            onCheckedChange={item.onCheckedChange}
                            onSelect={(event) => event.preventDefault()}>
                            <FlexBox align="center_left" className="w-fit gap-2">
                              {item.icon && <item.icon />} {item.label}
                            </FlexBox>

                            <ItemIndicator data-slot="dropdown-menu-checkbox-item-indicator">
                              <CheckIcon />
                            </ItemIndicator>
                          </CheckboxItem>
                        </Button>
                      ))}
                    </Group>
                  </Fragment>
                ))
              ) : (
                <FlexBox align="center_center" className="px-1 py-3 text-sm">
                  Filtre Bulunamadı...
                </FlexBox>
              )}
            </FlexBox>

            <div className="w-full px-2 pb-2">
              <Button
                variant="lightButton"
                borderRadius="smaller"
                className="w-full justify-start"
                disabled={activeFilterCount === 0}
                onClick={onClearFilters}>
                <FilterXIcon /> Filtreleri Temizle
              </Button>
            </div>
          </FlexBox>
        </Content>
      </Portal>
    </Root>
  );
}
