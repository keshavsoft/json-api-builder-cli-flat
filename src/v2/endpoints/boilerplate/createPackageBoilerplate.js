import path from "node:path";
import { createFlatHonoPackage } from "../../boilerplates/packages/index.js";
import { createFile, readTree } from "../../services/project/index.js";
import { sendJson } from "../../http/sendJson.js";

function toPackageName(rootDir) {
    const raw = path.basename(path.resolve(rootDir)).toLowerCase();
    const cleaned = raw.replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
    return cleaned || "my-flat-json-api";
}

/**
 * Handles POST /api/boilerplates/package — creates a clean ESM package.json ready for the generated Hono application.
 */
export function createPackageBoilerplate(_req, res, { rootDir }) {
    try {
        const pkg = createFlatHonoPackage(toPackageName(rootDir));
        const result = createFile(rootDir, "package.json", JSON.stringify(pkg, null, 2));
        sendJson(res, 200, {
            ok: true,
            ...result,
            source: "esm-hono-flat-json",
            tree: readTree(rootDir)
        });
    } catch (err) {
        sendJson(res, 400, { ok: false, error: err.message });
    }
}
