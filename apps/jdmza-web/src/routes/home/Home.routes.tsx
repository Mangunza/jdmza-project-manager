import { lazy } from "react";

const Home = lazy(() => import("../../pages/HomePage/HomePage"));

const HomeRoutes = [
  {
    path: "/",
    element: <Home />,
  },
];

export default HomeRoutes;