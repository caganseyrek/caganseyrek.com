import type { Metadata } from "next";

import { KutuphaneKaynakPage as Page } from "@/components/pages/kutuphane-kaynak-page";

import { getResources, getResourceTitle } from "@/lib/get-resource";

type TGenerateMetadataProps = {
  params: Promise<{ pathKey: string }>;
};

export async function generateMetadata({ params }: TGenerateMetadataProps): Promise<Metadata> {
  const { pathKey } = await params;
  const resourceTitle = getResourceTitle(pathKey);

  return {
    title: resourceTitle,
  };
}

export function generateStaticParams(): { pathKey: string }[] {
  return getResources().map((resource) => ({ pathKey: resource.pathKey }));
}

export default function KutuphaneKaynakPage() {
  return <Page />;
}
