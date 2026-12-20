import { getRunnerStatus as readRunnerStatus } from "../../services/runner/index.js";
import { sendJson } from "../../http/sendJson.js";

export function getRunnerStatus(_req, res) {
    sendJson(res, 200, { ok: true, ...readRunnerStatus() });
}
