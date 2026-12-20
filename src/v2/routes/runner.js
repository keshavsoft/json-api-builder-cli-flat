import { getRunnerStatus } from "../endpoints/runner/getRunnerStatus.js";
import { startRunner } from "../endpoints/runner/startRunner.js";
import { stopRunner } from "../endpoints/runner/stopRunner.js";
import { fetchRunnerEndpoint } from "../endpoints/runner/fetchRunnerEndpoint.js";
import { getRunnerDependencies } from "../endpoints/runner/getRunnerDependencies.js";
import { installRunnerDependencies } from "../endpoints/runner/installRunnerDependencies.js";
import { reinstallRunnerDependencies } from "../endpoints/runner/reinstallRunnerDependencies.js";

export function registerRunnerRoutes(routes) {
  routes["GET /api/runner/status"] = getRunnerStatus;
  routes["POST /api/runner/start"] = startRunner;
  routes["POST /api/runner/stop"] = stopRunner;
  routes["POST /api/runner/fetch"] = fetchRunnerEndpoint;
  routes["GET /api/runner/dependencies"] = getRunnerDependencies;
  routes["POST /api/runner/dependencies/install"] = installRunnerDependencies;
  routes["POST /api/runner/dependencies/reinstall"] = reinstallRunnerDependencies;
}
