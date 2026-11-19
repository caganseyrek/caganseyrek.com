import type { Metadata } from "next";
import type { Person, WithContext } from "schema-dts";

export const metadata = {
  name: "Çağan Seyrek",
  urls: {
    site: "https://caganseyrek.com",
    github: "https://github.com/caganseyrek",
    linkedin: "https://www.linkedin.com/in/caganseyrek/",
  },
  description:
    "Bilgisayar mühendisiyim. Full-stack yazılım geliştirici olarak ölçeklenebilir backend ve modern frontend sistemleri tasarlıyor ve geliştiriyorum.",
} as const;

export const headTags: Metadata = {
  icons: {
    icon: [
      { url: "/icons/favicon.ico" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  authors: {
    name: metadata.name,
    url: metadata.urls.site,
  },
  description: metadata.description,
  keywords: [
    "bilgisayar mühendisi",
    "yazılım mühendisi",
    "yazılım geliştirici",
    "full-stack geliştirici",
    "frontend geliştirici",
    "backend geliştirici",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: metadata.urls.site,
    title: metadata.name,
    siteName: metadata.name,
    description: metadata.description,
    images: {
      url: `${metadata.urls.site}/og-image.jpg`,
      width: 1200,
      height: 630,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: metadata.name,
    description: metadata.description,
    images: {
      url: `${metadata.urls.site}/twitter-image.jpg`,
    },
  },
} as const;

export const jsonLdData: WithContext<Person> = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: metadata.name,
  url: `${metadata.urls.site}/`,
  description: metadata.description,
  image: `${metadata.urls.site}/images/logo.png`,
  sameAs: [metadata.urls.github, metadata.urls.linkedin],
} as const;
