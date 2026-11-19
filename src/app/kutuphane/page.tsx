import type { Metadata } from "next";

import { KutuphanePage as Page } from "@/components/pages/kutuphane-page";

export const metadata: Metadata = {
  title: "Kütüphane",
};

export default function KutuphanePage() {
  return <Page />;
}
