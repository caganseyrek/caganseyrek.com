"use client";

import { GlobeIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { DisplayContainer } from "@/components/pages/partials/display-container";
import { DisplayGrid } from "@/components/pages/partials/display-grid";
import { PageTitle } from "@/components/pages/partials/page-title";

import { type IProject, projects } from "@/data/projects";

export function ProjectsClient() {
  return (
    <>
      <PageTitle title="Projeler" description="Hayata geçirdiğim projelerden birkaçı" />

      <DisplayGrid<IProject>
        data={projects}
        search={{
          placeholder: "Projelerde ara...",
          getSearchableText: (data) => [data.title, data.description, ...data.stack],
          notFoundMessage: "Aramaya göre proje bulunamadı",
        }}
        emptyMessage="Burada hiç proje yok..."
        renderContainer={(project) => (
          <DisplayContainer
            key={project.key}
            title={project.title}
            description={project.description}
            labels={project.stack}
            links={project.links.map((link) => ({
              key: link.key,
              icon: link.type === "repository" ? SiGithub : GlobeIcon,
              label: link.type === "repository" ? "Kaynak" : "Website",
              destination: { type: "external", url: link.url },
            }))}
          />
        )}
      />
    </>
  );
}
