import type { Metadata } from "next";

import { LibraryClient } from "@/components/pages/library-client";

import { loadCodeList } from "@/utils/loader";

export const metadata: Metadata = {
  title: "Kütüphane",
};

export default async function LibraryPage() {
  const codes = await loadCodeList();

  return <LibraryClient codes={codes} />;
}
