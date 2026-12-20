import { getIndexHtml, pageSpec } from "../../boilerplates/public/index.js";
import { sendJson } from "../../http/sendJson.js";

/**
 * Handles GET /api/ui/starter — returns the single-source-of-truth index.html and JSON-to-DOM spec
 * supplied by `json-api-builder-ui`.
 */
export function getUiStarter(_req, res) {
    sendJson(res, 200, {
        ok: true,
        source: "json-api-builder-ui",
        indexHtml: getIndexHtml(),
        pageSpec
    });
}
