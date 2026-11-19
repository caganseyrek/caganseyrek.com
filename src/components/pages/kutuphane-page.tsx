"use client";

import { CodeIcon, CogIcon, LayoutGridCirclesIcon } from "lucide-react";
import { DiJava } from "react-icons/di";
import {
  SiDotnet,
  SiElectron,
  SiExpress,
  SiFastify,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiRabbitmq,
  SiRedis,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

import { FilterableDataPage } from "@/components/filterable-data-page";
import { PageTitle } from "@/components/page-title";
import { ResourceContainer } from "@/components/resource-container";

import { getResources } from "@/lib/get-resource";

import type { IResource, TResourceType, TTechStackItem } from "@/types";

export function KutuphanePage() {
  return (
    <FilterableDataPage<IResource, TTechStackItem | TResourceType>
      pageTitle={
        <PageTitle title="Kütüphane" description="Kullanışlı bulduğum kodlar ve yapılandırmalar" />
      }
      filterableData={getResources()}
      notFoundMessage="Seçilen filtrelere uygun kaynak bulunamadı"
      search={{
        placeholder: "Kütüphanede ara...",
        getSearchableText: (resource) => [resource.title, resource.description],
      }}
      select={{
        optionGroups: [
          {
            groupName: "Tür",
            options: [
              { name: "Arayüz Bileşeni", icon: LayoutGridCirclesIcon },
              { name: "Yardımcı Kod", icon: CodeIcon },
              { name: "Yapılandırma", icon: CogIcon },
            ],
          },
          {
            groupName: "Diller",
            options: [
              { name: "TypeScript", icon: SiTypescript },
              { name: "JavaScript", icon: SiJavascript },
              { name: "Java", icon: DiJava },
              { name: "C#", icon: TbBrandCSharp },
            ],
          },
          {
            groupName: "Teknolojiler",
            options: [
              { name: "Node.js", icon: SiNodedotjs },
              { name: "Next.js", icon: SiNextdotjs },
              { name: "Vite.js", icon: SiVite },
              { name: "Fastify", icon: SiFastify },
              { name: "Express.js", icon: SiExpress },
              { name: "Electron.js", icon: SiElectron },
              { name: "SpringBoot", icon: SiSpringboot },
              { name: ".NET Core", icon: SiDotnet },
              { name: "RabbitMQ", icon: SiRabbitmq },
              { name: "Redis", icon: SiRedis },
              { name: "TailwindCSS", icon: SiTailwindcss },
            ],
          },
        ],
        getFilterableOptions: (option) =>
          [...option.stack, option.type] as (TTechStackItem | TResourceType)[],
      }}
      renderFilteredData={(resource) => (
        <ResourceContainer key={resource.pathKey} resource={resource} />
      )}
    />
  );
}
