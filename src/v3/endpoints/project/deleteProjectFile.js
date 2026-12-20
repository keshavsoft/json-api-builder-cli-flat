import { deleteFile, readTree } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles DELETE /api/project/file?path=<relPath>
 */
export function deleteProjectFile(_req, res, { rootDir, reqUrl }) {
    const relPath = reqUrl.searchParams.get("path") ?? "";
    try {
        const result = deleteFile(rootDir, relPath);
        sendJson(res, 200, { ok: true, ...result, tree: readTree(rootDir) });
    } catch (err) {
        sendJson(res, 400, { ok: false, error: err.message });
    }
}
