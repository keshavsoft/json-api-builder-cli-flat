import { serveStatic } from "./http/serveStatic.js";
import { sendJson } from "./http/sendJson.js";
import { createRouteTable } from "./routes/index.js";

const ROUTE_TABLE = createRouteTable();

/** Native Node HTTP dispatcher. Routes map HTTP method + URL to endpoint handlers. */
export function createRouter({ rootDir, publicDir }) {
  return (req, res) => {
    const reqUrl = new URL(req.url ?? "/", "http://localhost");
    const key = `${req.method} ${reqUrl.pathname}`;
    const endpoint = ROUTE_TABLE[key];

    if (endpoint) {
      endpoint(req, res, { rootDir, reqUrl });
      return;
    }

    if (req.method === "GET") {
      serveStatic(publicDir, reqUrl.pathname, res);
      return;
    }

    sendJson(res, 404, { ok: false, error: "Route not found" });
  };
}
