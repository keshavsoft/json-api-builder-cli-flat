/** Package manifests for generated project flavors. */
export function createFlatHonoPackage(name) {
  return {
    name,
    version: "1.0.0",
    type: "module",
    scripts: { start: "node server.js" },
    dependencies: {
      hono: "^4.7.0",
      "@hono/node-server": "^1.13.7",
      "json-file-operations-store": "^3.0.0"
    }
  };
}
