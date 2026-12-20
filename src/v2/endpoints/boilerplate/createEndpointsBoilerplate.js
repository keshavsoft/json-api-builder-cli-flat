import { validateFolderPath } from "../../middleware/folder/validateFolderInput.js";
import { appBoilerplates } from "../../boilerplates/app/index.js";
import { hookRouteIntoParent } from "../../services/boilerplate/index.js";
import { renderTemplate } from "../../services/boilerplate/index.js";
import { createFile, readTree } from "../../services/project/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";


/**
 * Handles POST /api/boilerplates/endpoints
 */
export function createEndpointsBoilerplate(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const folderPath = validateFolderPath(body.path).replace(/^\/+|\/+$/g, "");
            const relFilePath = `${folderPath}/endpoints.js`;
            const result = createFile(rootDir, relFilePath, renderTemplate(appBoilerplates.endpoints, appBoilerplates.layouts.endPoints.sendInput));
            const hook = hookRouteIntoParent(rootDir, folderPath, "endpoints.js");
            sendJson(res, 200, {
                ok: true,
                ...result,
                source: "appBoilerplates.endpoints",
                hook,
                tree: readTree(rootDir)
            });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
