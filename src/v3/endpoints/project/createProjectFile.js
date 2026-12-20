import { validateFilePath } from "../../middleware/file/validateFileInput.js";
import { createFile, readTree } from "../../services/project/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles POST /api/project/files
 */
export function createProjectFile(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const result = createFile(rootDir, validateFilePath(body.path));
            sendJson(res, 200, { ok: true, ...result, tree: readTree(rootDir) });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
