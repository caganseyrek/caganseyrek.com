"use client";

import { type ReactNode, useMemo, useState } from "react";

import { GhostIcon } from "lucide-react";

import { Button } from "@/components/base/button";
import { createFilterTrigger, FilterDropdown } from "@/components/base/filter-dropdown";
import { FlexBox } from "@/components/base/flexbox";
import { SearchBar } from "@/components/base/search-bar";

import { cn } from "@/lib/ui-utils";

import type { TIcon } from "@/types";

interface IFilterableDataPageProps<TFilterableData, TSelectOption extends string> {
  filterableData: TFilterableData[];
  notFoundMessage: string;
  search: {
    placeholder: string;
    getSearchableText: (data: TFilterableData) => string[];
  };
  select: {
    optionGroups: {
      groupName: string;
      options: { name: TSelectOption; icon?: TIcon }[];
    }[];
    getFilterableOptions: (data: TFilterableData) => TSelectOption[];
  };
  pageTitle: ReactNode;
  renderFilteredData: (filteredData: TFilterableData) => ReactNode;
}

export function FilterableDataPage<TFilterableData, TSelectOption extends string>({
  filterableData,
  notFoundMessage,
  search,
  select,
  pageTitle,
  renderFilteredData,
}: IFilterableDataPageProps<TFilterableData, TSelectOption>) {
  const [query, setQuery] = useState<string>("");
  const [options, setOptions] = useState<Record<TSelectOption, boolean>>(
    Object.fromEntries(
      select.optionGroups.flatMap((group) => group.options.map(({ name }) => [name, false])),
    ) as Record<TSelectOption, boolean>,
  );

  const selectedOptions = useMemo(
    () =>
      Object.entries(options)
        .filter(
          // Select the filters with the value 'true'
          ([, isSelected]) => isSelected,
        )
        .map(
          // Map the results to correct type
          ([option]) => option as TSelectOption,
        ),
    [options],
  );

  const filteredData = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");

    return filterableData.filter((data) => {
      const matchesQuery =
        !normalizedQuery ||
        search
          .getSearchableText(data)
          .some((text) => text.trim().toLocaleLowerCase("tr-TR").includes(normalizedQuery));

      const matchesFilters =
        selectedOptions.length === 0 ||
        select.getFilterableOptions(data).some((option) => selectedOptions.includes(option));

      return matchesQuery && matchesFilters;
    });
  }, [filterableData, query, selectedOptions, search, select]);

  function clearFilters() {
    setOptions(
      (current) =>
        Object.fromEntries(Object.keys(current).map((key) => [key, false])) as Record<
          TSelectOption,
          boolean
        >,
    );
  }
  function clearSearch() {
    setQuery("");
  }

  function clearAllFilters() {
    clearFilters();
    clearSearch();
  }

  return (
    <>
      {pageTitle}

      <FlexBox align="center_center" className={cn("items-stretch", "max-[400px]:flex-col")}>
        <SearchBar
          placeholder={search.placeholder}
          value={query}
          onChange={(event) => setQuery(String(event.currentTarget.value))}
          onClear={clearSearch}
        />

        <FilterDropdown
          triggerButtonComponent={createFilterTrigger(selectedOptions.length)}
          filterGroups={select.optionGroups.map((group) => ({
            key: group.groupName,
            name: group.groupName,
            items: group.options.map((option) => ({
              key: option.name,
              label: option.name,
              icon: option.icon,
              checked: options[option.name],
              onCheckedChange: (checked) =>
                setOptions((current) => ({ ...current, [option.name]: checked })),
            })),
          }))}
          options={{
            searchPlaceholder: search.placeholder,
            activeFilterCount: selectedOptions.length,
            onClearFilters: clearFilters,
          }}
        />
      </FlexBox>

      {filteredData.length === 0 && selectedOptions.length === 0 && query.trim() === "" ? (
        <FlexBox
          direction="column"
          align="center_center"
          className="border-gray-2 bg-gray-1/50 col-span-2 gap-3 rounded-lg border px-5 py-20 text-sm">
          <GhostIcon />
          Sayfa boş gözüküyor...
        </FlexBox>
      ) : (
        <div className="grid w-full flex-1 grid-cols-2 grid-rows-1 gap-2.5 max-[580px]:grid-cols-1">
          {filteredData.length > 0 ? (
            filteredData.map((data) => renderFilteredData(data))
          ) : (
            <FlexBox
              direction="column"
              align="center_center"
              className="border-gray-2 bg-gray-1/50 col-span-2 gap-3 rounded-lg border px-5 py-20 text-sm">
              {notFoundMessage}
              <Button variant="lightButton" borderRadius="smaller" onClick={clearAllFilters}>
                Tüm Filtreleri Temizle
              </Button>
            </FlexBox>
          )}
        </div>
      )}
    </>
  );
}
