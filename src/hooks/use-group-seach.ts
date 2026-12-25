import { useMemo, useState } from "react";

import { normalizeSearchText } from "@/lib/utils";

import type { IGroup } from "@/types";

interface IUseSearchProps<TItem> {
  groups: IGroup<TItem>[];
  getSearchableText: (item: TItem) => string[];
}

export function useGroupSearch<TItem>({ groups, getSearchableText }: IUseSearchProps<TItem>) {
  const [query, setQuery] = useState("");

  const filteredGroups = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);

    if (!normalizedQuery) return groups;

    return groups
      .map((group) => {
        const isGroupMatch = normalizeSearchText(group.title).includes(normalizedQuery);
        if (isGroupMatch) return group;

        const matchingItems = group.items.filter((item) =>
          getSearchableText(item).some((text) =>
            normalizeSearchText(text).includes(normalizedQuery),
          ),
        );
        return { ...group, items: matchingItems };
      })
      .filter((group) => group.items.length > 0);
  }, [groups, query, getSearchableText]);

  return { query, setQuery, filteredGroups };
}
