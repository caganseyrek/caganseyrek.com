import { useMemo, useState } from "react";

import { normalizeSearchText } from "@/lib/utils";

interface IUseSearchProps<TItem> {
  items: TItem[];
  getSearchableText: (item: TItem) => string[];
}

export function useFlatSearch<TItem>({ items, getSearchableText }: IUseSearchProps<TItem>) {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);

    return items.filter(
      (item) =>
        !normalizedQuery ||
        getSearchableText(item).some((text) => normalizeSearchText(text).includes(normalizedQuery)),
    );
  }, [items, query, getSearchableText]);

  return { query, setQuery, filteredItems };
}
