import { startApp } from "../../services/runner/index.js";
import { readJsonBody } from "../../http/readJsonBody.js";
import { sendJson } from "../../http/sendJson.js";

export function startRunner(req, res, { rootDir }) {
    readJsonBody(req)
        .then((body) => {
            const port = body?.port ? Number(body.port) : 3001;
            const result = startApp(rootDir, port);
            sendJson(res, 200, { ok: true, ...result });
        })
        .catch((err) => {
            sendJson(res, 400, { ok: false, error: err.message });
        });
}
