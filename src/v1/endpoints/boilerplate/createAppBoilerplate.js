import { appBoilerplates } from "../../boilerplates/app/index.js";
import { renderTemplate } from "../../services/boilerplate/index.js";
import { createFile, readTree } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";


/**
 * Handles POST /api/boilerplates/app
 */
export function createAppBoilerplate(_req, res, { rootDir }) {
    try {
        const appCode = renderTemplate(appBoilerplates.app, appBoilerplates.layouts.app.sendInput);
        const result = createFile(rootDir, "app.js", appCode);
        sendJson(res, 200, {
            ok: true,
            ...result,
            source: "appBoilerplates.app",
            tree: readTree(rootDir)
        });
    } catch (err) {
        sendJson(res, 400, { ok: false, error: err.message });
    }
}
