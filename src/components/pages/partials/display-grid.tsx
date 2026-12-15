"use client";

import { type ReactNode, useMemo, useState } from "react";

import { cn } from "cn";
import { GalaxyIcon, GhostIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";

import { SearchBar } from "@/components/pages/partials/search-bar";

interface IDisplayGridProps<TItem> {
  data: TItem[];
  search: {
    placeholder: string;
    getSearchableText: (data: TItem) => string[];
    notFoundMessage: string;
  };
  renderContainer: (data: TItem) => ReactNode;
  emptyMessage: string;
  className?: string;
}

export function DisplayGrid<TItem>({
  data,
  search,
  renderContainer,
  emptyMessage,
  className,
}: IDisplayGridProps<TItem>) {
  const [query, setQuery] = useState("");

  const filteredData = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");

    return data.filter(
      (data) =>
        !normalizedQuery ||
        search
          .getSearchableText(data)
          .map((text) => text.trim().toLocaleLowerCase("tr-TR"))
          .some((text) => text.includes(normalizedQuery)),
    );
  }, [data, query, search]);

  return (
    <>
      <SearchBar
        value={query}
        onChange={(event) => setQuery(String(event.currentTarget.value))}
        placeholder={search.placeholder}
      />

      {data.length > 0 ? (
        filteredData.length > 0 ? (
          <div
            className={cn(
              "grid w-full flex-1 grid-cols-2 grid-rows-1 gap-3",
              "max-[650px]:grid-cols-1",
              className,
            )}>
            {filteredData.map(renderContainer)}
          </div>
        ) : (
          <FlexBox
            align="middle_center"
            direction="column"
            className="bg-container h-50 rounded-xl border">
            <GhostIcon className="text-foreground size-6!" />
            {search.notFoundMessage}
          </FlexBox>
        )
      ) : (
        <FlexBox
          align="middle_center"
          direction="column"
          className="bg-container h-50 rounded-xl border">
          <GalaxyIcon className="text-foreground size-6!" />
          {emptyMessage}
        </FlexBox>
      )}
    </>
  );
}
