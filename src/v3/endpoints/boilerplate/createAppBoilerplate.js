import { createFile, readTree } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";

const APP_WITH_STORE_CODE = `import { Hono } from "hono";
import { serveStatic } from "@hono/node-server/serve-static";
import JsonFileStore from "json-file-operations-store";

const dataStore = new JsonFileStore();
dataStore.configure({ dataRoot: new URL("./data/", import.meta.url) });

const input = { dataStore };
const app = new Hono();

app.use("/*", serveStatic({ root: "./public" }));

export default app;
`;

/**
 * Handles POST /api/boilerplates/app — creates app.js wired with a shared JsonFileStore instance.
 */
export function createAppBoilerplate(_req, res, { rootDir }) {
    try {
        const result = createFile(rootDir, "app.js", APP_WITH_STORE_CODE);
        sendJson(res, 200, {
            ok: true,
            ...result,
            source: "appBoilerplates.app.dataStore",
            tree: readTree(rootDir)
        });
    } catch (err) {
        sendJson(res, 400, { ok: false, error: err.message });
    }
}
