"use client";

import { Puzzle } from "lucide-react";
import type { Metadata } from "next";

import { SystemPage } from "@/components/system-page";

export const metadata: Metadata = {
  title: "Hata...",
};

export default function ErrorPage() {
  return (
    <SystemPage
      type="error"
      icon={<Puzzle className="text-foreground h-9.5 w-8.5" />}
      content={{
        title: "Hmmm...",
        description: "Bir hata olmuş gibi görünüyor. Çok üzgünüm.",
      }}
    />
  );
}
