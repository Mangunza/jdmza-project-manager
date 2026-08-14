import { lazy } from "react";

import GuestRoute from "../../components/auth/GuestRoute";

const Login = lazy(
  () => import("../../pages/AuthPage/LoginPage/LoginPage")
);

const SignUp = lazy(
  () => import("../../pages/AuthPage/SignUpPage/SignUpPage")
);

const Unauthorized = lazy(
  () => import("../../pages/AuthPage/UnauthorizedPage/UnauthorizedPage")
);

const AuthRoutes = [
  {
    path: "/login",
    element: (
      <GuestRoute>
        <Login />
      </GuestRoute>
    ),
  },

  {
    path: "/signup",
    element: (
      <GuestRoute>
        <SignUp />
      </GuestRoute>
    ),
  },

  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },
];

export default AuthRoutes;