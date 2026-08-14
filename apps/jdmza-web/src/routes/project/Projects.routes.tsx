import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const Projects = lazy(
  () => import("../../pages/ProjectPage/ProjectsPage")
);

const ProjectRoutes = [
  {
    path: "/projects",
    element: (
      <ProtectedRoute>
        <Projects />
      </ProtectedRoute>
    ),
  },
];

export default ProjectRoutes;