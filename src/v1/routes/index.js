import { registerProjectRoutes } from "./project.js";
import { registerBoilerplateRoutes } from "./boilerplate.js";
import { registerRunnerRoutes } from "./runner.js";
import { registerUiRoutes } from "./ui.js";

export function createRouteTable() {
  const routes = Object.create(null);
  registerProjectRoutes(routes);
  registerBoilerplateRoutes(routes);
  registerRunnerRoutes(routes);
  registerUiRoutes(routes);
  return routes;
}
