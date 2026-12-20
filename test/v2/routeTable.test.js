import test from "node:test";
import assert from "node:assert/strict";
import { createRouteTable } from "../../src/v2/routes/index.js";

test("v2-derived flat CLI exposes all 19 operations under the new URL structure", () => {
  const routes = createRouteTable();
  assert.equal(Object.keys(routes).length, 19);
  for (const key of [
    "GET /api/project",
    "GET /api/project/tree",
    "GET /api/project/file",
    "POST /api/project/folders",
    "POST /api/project/files",
    "PUT /api/project/file",
    "DELETE /api/project/file",
    "POST /api/boilerplates/app",
    "POST /api/boilerplates/routes",
    "POST /api/boilerplates/endpoints",
    "POST /api/boilerplates/package",
    "GET /api/runner/status",
    "POST /api/runner/start",
    "POST /api/runner/stop",
    "POST /api/runner/fetch",
    "GET /api/runner/dependencies",
    "POST /api/runner/dependencies/install",
    "POST /api/runner/dependencies/reinstall",
    "GET /api/ui/starter"
  ]) assert.equal(typeof routes[key], "function", `Missing route: ${key}`);
});
