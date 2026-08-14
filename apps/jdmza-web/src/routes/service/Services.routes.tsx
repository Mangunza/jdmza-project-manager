import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const Services = lazy(
  () => import("../../pages/ServicePage/ServicePage")
);

const ServiceRoutes = [
  {
    path: "/services",
    element: (
      <ProtectedRoute>
        <Services />
      </ProtectedRoute>
    ),
  },
];

export default ServiceRoutes;