"use client";

import { PageTitle } from "@/components/partials/page-title";
import { ProjectDisplay } from "@/components/partials/project-display";
import { SearchBar } from "@/components/partials/search-bar";
import { SearchResults } from "@/components/partials/search-results";

import { useFlatSearch } from "@/hooks/use-flat-search";

import { projects } from "@/data/projects";

export function ProjectsPageClient() {
  const {
    query,
    setQuery,
    filteredItems: filteredProjects,
  } = useFlatSearch({
    items: projects,
    getSearchableText: (data) => [data.title, data.description, ...data.stack],
  });

  return (
    <>
      <PageTitle title="Projeler" description="Hayata geçirdiğim projelerden birkaçı" />

      <SearchBar
        value={query}
        onChange={(event) => setQuery(String(event.currentTarget.value))}
        placeholder="Projelerde ara..."
      />

      <SearchResults
        hasAnyData={projects.length > 0}
        hasResults={filteredProjects.length > 0}
        noDataMessage="Burada hiç proje yok..."
        notFoundMessage="Aramaya göre proje bulunamadı"
        className="grid w-full flex-1 grid-cols-2 grid-rows-1 gap-3 max-[650px]:grid-cols-1">
        {filteredProjects.map((project) => (
          <ProjectDisplay key={project.key} project={project} showStack />
        ))}
      </SearchResults>
    </>
  );
}
