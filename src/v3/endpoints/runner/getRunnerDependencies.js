import { sendJson } from "../../http/sendJson.js";
import { checkDeps } from "../../services/runner/index.js";

export function getRunnerDependencies(_req, res, { rootDir }) {
    try {
        const result = checkDeps({ rootDir });
        sendJson(res, 200, result);
    } catch (err) {
        sendJson(res, 500, { ok: false, error: err.message });
    }
}
