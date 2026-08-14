import AuthRoutes from "./auth/Auth.routes";
import HomeRoutes from "./home/Home.routes";

import DashboardRoutes from "./dashboard/Dashboard.routes";
import ProjectRoutes from "./project/Projects.routes";
import ClientRoutes from "./client/Clients.routes";
import ServiceRoutes from "./service/Services.routes";
import TaskRoutes from "./task/Tasks.routes";

import UserRoutes from "./user/User.routes";
import OtherRoutes from "./other/Other.routes";

const allRoutes = [
  ...HomeRoutes,
  ...AuthRoutes,

  ...DashboardRoutes,
  ...ProjectRoutes,
  ...ClientRoutes,
  ...ServiceRoutes,
  ...TaskRoutes,

  ...UserRoutes,
  ...OtherRoutes,
];

export default allRoutes;