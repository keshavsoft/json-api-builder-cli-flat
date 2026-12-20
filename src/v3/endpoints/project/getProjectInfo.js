import { sendJson } from "../../http/sendJson.js";

/**
 * Handles GET /api/project
 */
export function getProjectInfo(_req, res, { rootDir }) {
    sendJson(res, 200, {
        name: "json-api-builder-cli-flat",
        version: "1.0.0",
        format: "tree.json",
        flavor: "sendInput",
        rootDir
    });
}
