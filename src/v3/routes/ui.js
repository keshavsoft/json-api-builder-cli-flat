import { getUiStarter } from "../endpoints/ui/getUiStarter.js";

export function registerUiRoutes(routes) {
  routes["GET /api/ui/starter"] = getUiStarter;
}
