import { validateFolderPath } from "../../middleware/folder/validateFolderInput.js";
import { appBoilerplates } from "../../boilerplates/app/index.js";
import { renderTemplate } from "../../services/boilerplate/index.js";
import { hookRouteIntoParent } from "../../services/boilerplate/index.js";
import { createFile, readTree } from "../../services/project/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";


/**
 * Handles POST /api/boilerplates/routes
 */
export function createRoutesBoilerplate(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const folderPath = validateFolderPath(body.path).replace(/^\/+|\/+$/g, "");
            const relFilePath = `${folderPath}/routes.js`;
            const routesCode = renderTemplate(appBoilerplates.routes, appBoilerplates.layouts.routes.sendInput);
            const result = createFile(rootDir, relFilePath, routesCode);
            const hook = hookRouteIntoParent(rootDir, folderPath, "routes.js");
            sendJson(res, 200, {
                ok: true,
                ...result,
                source: "appBoilerplates.routes",
                hook,
                tree: readTree(rootDir)
            });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
