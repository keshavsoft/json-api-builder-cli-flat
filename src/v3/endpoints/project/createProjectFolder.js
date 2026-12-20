import { validateFolderPath } from "../../middleware/folder/validateFolderInput.js";
import { createFolder, readTree } from "../../services/project/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles POST /api/project/folders
 */
export function createProjectFolder(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const result = createFolder(rootDir, validateFolderPath(body.path));
            sendJson(res, 200, { ok: true, ...result, tree: readTree(rootDir) });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
