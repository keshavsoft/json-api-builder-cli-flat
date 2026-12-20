import { readTree } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles GET /api/project/tree
 */
export function getProjectTree(_req, res, { rootDir }) {
    try {
        sendJson(res, 200, readTree(rootDir));
    } catch (err) {
        sendJson(res, 500, { error: err.message });
    }
}
