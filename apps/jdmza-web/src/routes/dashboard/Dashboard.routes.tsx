import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const Dashboard = lazy(
  () => import("../../pages/DashboardPage/DashboardPage")
);

const DashboardRoutes = [
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
];

export default DashboardRoutes;