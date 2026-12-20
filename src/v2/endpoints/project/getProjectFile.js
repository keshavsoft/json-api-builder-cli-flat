import { readFileContent } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles GET /api/project/file?path=<relPath>
 */
export function getProjectFile(_req, res, { rootDir, reqUrl }) {
    const relPath = reqUrl.searchParams.get("path") ?? "";
    try {
        const result = readFileContent(rootDir, relPath);
        sendJson(res, 200, { ok: true, ...result });
    } catch (err) {
        sendJson(res, 400, { ok: false, error: err.message });
    }
}
