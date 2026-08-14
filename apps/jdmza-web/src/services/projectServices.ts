import { getAPI } from "@jm/api";
import { PROJECT_URL } from "@jm/api";
import type { Project } from "@jm/types";

interface ProjectsResponse {
  projects: Project[];
}

export async function projectList(): Promise<Project[]> {
  const result = await getAPI<ProjectsResponse | Project[]>(
    PROJECT_URL
  );

  if (Array.isArray(result)) {
    return result;
  }

  return result.projects;
}