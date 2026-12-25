import type { Metadata } from "next";

import { ProjectsPageClient } from "@/components/pages/projects-page-client";

export const metadata: Metadata = {
  title: "Projeler",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
