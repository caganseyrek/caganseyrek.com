import { resources } from "@/data/resources";

import type { IResource } from "@/types";

export function getResources(): IResource[] {
  return resources;
}

export function getResource(pathKey: string): IResource | null {
  const filteredResources = resources.filter((resource) => resource.pathKey === pathKey);
  if (!filteredResources[0] || filteredResources.length !== 1) return null;
  return filteredResources[0];
}

export function getResourceTitle(pathKey: string): string | null {
  const resource = getResource(pathKey);
  return resource ? resource.title : null;
}
