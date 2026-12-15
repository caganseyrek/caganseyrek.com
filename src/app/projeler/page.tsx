import type { Metadata } from "next";

import { ProjectsClient } from "@/components/pages/projects-client";

export const metadata: Metadata = {
  title: "Projeler",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
