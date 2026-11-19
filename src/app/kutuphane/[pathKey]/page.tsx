import type { Metadata } from "next";

import { KutuphaneKaynakPage as Page } from "@/components/pages/kutuphane-kaynak-page";

import { getResource } from "@/lib/utils";

type TGenerateMetadataProps = {
  params: Promise<{ pathKey: string }>;
};

export async function generateMetadata({ params }: TGenerateMetadataProps): Promise<Metadata> {
  const { pathKey } = await params;
  const resourceTitle = getResource.titleByPathKey(pathKey);

  return {
    title: resourceTitle,
  };
}

export function generateStaticParams(): { pathKey: string }[] {
  return getResource.all.map((resource) => ({ pathKey: resource.pathKey }));
}

export default function KutuphaneKaynakPage() {
  return <Page />;
}
