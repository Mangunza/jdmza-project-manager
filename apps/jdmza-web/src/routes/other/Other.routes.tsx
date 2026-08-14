import { lazy } from "react";

const NotFound = lazy(
  () => import("../../pages/OtherPage/NotFoundPage/NotFoundPage")
);

const OtherRoutes = [
  {
    path: "*",
    element: <NotFound />,
  },
];

export default OtherRoutes;