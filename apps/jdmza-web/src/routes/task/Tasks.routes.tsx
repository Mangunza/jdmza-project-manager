import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const Tasks = lazy(
  () => import("../../pages/TaskPage/TaskPage")
);

const TaskRoutes = [
  {
    path: "/tasks",
    element: (
      <ProtectedRoute>
        <Tasks />
      </ProtectedRoute>
    ),
  },
];

export default TaskRoutes;