import { lazy } from "react";

import ProtectedRoute from "../../components/auth/ProtectedRoute";

const UserProfilePage = lazy(
  () => import("../../pages/UserPage/UserProfilePage/UserProfilePage")
);

const SettingsPage = lazy(
  () => import("./../../pages/ServicePage/ServicePage")
);

const UserRoutes = [
  {
    path: "/user",
    element: (
      <ProtectedRoute>
        <UserProfilePage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/settings",
    element: (
      <ProtectedRoute>
        <SettingsPage />
      </ProtectedRoute>
    ),
  },
];

export default UserRoutes;