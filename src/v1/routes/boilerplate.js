import { createAppBoilerplate } from "../endpoints/boilerplate/createAppBoilerplate.js";
import { createRoutesBoilerplate } from "../endpoints/boilerplate/createRoutesBoilerplate.js";
import { createEndpointsBoilerplate } from "../endpoints/boilerplate/createEndpointsBoilerplate.js";
import { createPackageBoilerplate } from "../endpoints/boilerplate/createPackageBoilerplate.js";

export function registerBoilerplateRoutes(routes) {
  routes["POST /api/boilerplates/app"] = createAppBoilerplate;
  routes["POST /api/boilerplates/routes"] = createRoutesBoilerplate;
  routes["POST /api/boilerplates/endpoints"] = createEndpointsBoilerplate;
  routes["POST /api/boilerplates/package"] = createPackageBoilerplate;
}
