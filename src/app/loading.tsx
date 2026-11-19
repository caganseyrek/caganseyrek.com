import { Loader } from "lucide-react";
import type { Metadata } from "next";

import { SystemPage } from "@/components/system-page";

export const metadata: Metadata = {
  title: "Yükleniyor...",
};

export default function LoadingPage() {
  return <SystemPage type="loading" icon={<Loader className="animate-spin" />} />;
}
