import { Origami } from "lucide-react";
import type { Metadata } from "next";

import { SystemPage } from "@/components/system-page";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı...",
};

export default function NotFoundPage() {
  return (
    <SystemPage
      type="not_found"
      icon={<Origami className="text-foreground h-9.5 w-8.5" />}
      content={{
        title: "404",
        description: "Sitede yer almayan bir yere ulaştık.",
      }}
    />
  );
}
