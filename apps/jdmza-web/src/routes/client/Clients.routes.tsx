import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const Clients = lazy(
  () => import("../../pages/ClientPage/ClientPage")
);

const ClientRoutes = [
  {
    path: "/clients",
    element: (
      <ProtectedRoute>
        <Clients />
      </ProtectedRoute>
    ),
  },
];

export default ClientRoutes;