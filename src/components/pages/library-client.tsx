"use client";

import { SearchCodeIcon } from "lucide-react";

import { DisplayContainer } from "@/components/pages/partials/display-container";
import { DisplayGrid } from "@/components/pages/partials/display-grid";
import { PageTitle } from "@/components/pages/partials/page-title";

import { paths } from "@/data/menu";

import type { IListedCode } from "@/types";

interface ILibraryClientProps {
  codes: IListedCode[];
}

export function LibraryClient({ codes }: ILibraryClientProps) {
  return (
    <>
      <PageTitle title="Kütüphane" description="Kullanışlı bulduğum kodlar ve yapılandırmalar" />

      <DisplayGrid<IListedCode>
        data={codes}
        search={{
          placeholder: "Kodları ara...",
          getSearchableText: (data) => [data.title, data.description, ...data.stack],
          notFoundMessage: "Aramaya göre kod bulunamadı",
        }}
        emptyMessage="Burada hiç kod yok..."
        renderContainer={(code) => (
          <DisplayContainer
            key={code.title}
            title={code.title}
            description={code.description}
            labels={[code.type, ...code.stack]}
            links={[
              {
                key: "code-page-link",
                icon: SearchCodeIcon,
                label: "İncele",
                destination: {
                  type: "internal",
                  path: `${paths.library}/${code.slug}`,
                },
              },
            ]}
          />
        )}
      />
    </>
  );
}
