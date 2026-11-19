"use client";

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
import { ProjectContainer } from "@/components/project-container";

import { projects } from "@/data/projects";

import { IProject, TTechStackItem } from "@/types";

export function ProjelerPage() {
  return (
    <FilterableDataPage<IProject, TTechStackItem>
      filterableData={projects}
      notFoundMessage="Seçilen filtrelere uygun proje bulunamadı"
      search={{
        placeholder: "Projelerde ara...",
        getSearchableText: (project) => [project.title, project.description],
      }}
      select={{
        optionGroups: [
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
        getFilterableOptions: (project) => project.stack,
      }}
      pageTitle={<PageTitle title="Projeler" description="Hayata geçirdiğim projelerden birkaçı" />}
      renderFilteredData={(project) => <ProjectContainer key={project.key} project={project} />}
    />
  );
}
