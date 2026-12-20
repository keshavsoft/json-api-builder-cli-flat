import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { startServer } from "../../src/v1/server.js";

test("boilerplate endpoints generate Send Input files and hook them using snippets", async () => {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), "flat-cli-generation-"));
  const { server, url } = await startServer({ rootDir, port: 0 });
  const post = async (route, body = {}) => {
    const response = await fetch(`${url}${route}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });
    assert.equal(response.status, 200);
    return response.json();
  };

  try {
    await post("/api/boilerplates/app");
    await post("/api/project/folders", { path: "api" });
    const routes = await post("/api/boilerplates/routes", { path: "api" });
    assert.equal(routes.hook.flavor, "sendInput");
    await post("/api/project/folders", { path: "api/ledger" });
    const endpoints = await post("/api/boilerplates/endpoints", { path: "api/ledger" });
    assert.equal(endpoints.hook.flavor, "sendInput");

    const appCode = fs.readFileSync(path.join(rootDir, "app.js"), "utf8");
    const routesCode = fs.readFileSync(path.join(rootDir, "api/routes.js"), "utf8");
    const endpointCode = fs.readFileSync(path.join(rootDir, "api/ledger/endpoints.js"), "utf8");
    assert.match(appCode, /import apiRoutes from ".\/api\/routes\.js"/);
    assert.match(appCode, /app\.route\("\/api", apiRoutes\(input\)\)/);
    assert.match(routesCode, /import ledgerEndpoints from ".\/ledger\/endpoints\.js"/);
    assert.match(routesCode, /routes\.route\("\/ledger", ledgerEndpoints\(input\)\)/);
    assert.match(endpointCode, /export default function routes\(input = \{\}\)/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(rootDir, { recursive: true, force: true });
  }
});
