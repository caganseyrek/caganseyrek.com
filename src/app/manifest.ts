import type { MetadataRoute } from "next";

import { metadata } from "@/data/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: metadata.urls.site,
    name: metadata.name,
    short_name: metadata.name,
    description: metadata.description,
    scope: "/",
    start_url: "/",
    display: "standalone",
    orientation: "natural",
    background_color: "#1A1A1A",
    theme_color: "#1A1A1A",
    icons: [
      {
        src: "/icons/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
