import { sendJson } from "../../http/sendJson.js";
import { installDeps } from "../../services/runner/index.js";

export async function installRunnerDependencies(_req, res, { rootDir }) {
    try {
        const result = await installDeps({ rootDir });
        sendJson(res, result.ok ? 200 : 500, result);
    } catch (err) {
        sendJson(res, 500, { ok: false, error: err.message });
    }
}
