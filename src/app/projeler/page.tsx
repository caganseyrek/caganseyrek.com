import type { Metadata } from "next";

import { ProjelerPage as Page } from "@/components/pages/projeler-page";

export const metadata: Metadata = {
  title: "Projeler",
};

export default function ProjelerPage() {
  return <Page />;
}
