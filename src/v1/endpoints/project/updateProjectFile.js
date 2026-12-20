import { validateFilePath, validateFileContent } from "../../middleware/file/validateFileInput.js";
import { writeFileContent, readTree } from "../../services/project/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles PUT /api/project/file — saves edited file content from Monaco.
 */
export function updateProjectFile(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const result = writeFileContent(rootDir, validateFilePath(body.path), validateFileContent(body.content));
            sendJson(res, 200, { ok: true, ...result, tree: readTree(rootDir) });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
