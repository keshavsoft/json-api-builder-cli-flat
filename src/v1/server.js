import http from "node:http";
import path from "node:path";
import { createRouter } from "./router.js";
import { publicDirectory } from "./boilerplates/public/index.js";

const PUBLIC_V14_DIR = publicDirectory;

/**
 * Starts the v1 modular local HTTP server serving `public/v1/` (menu-driven: Backend / Frontend / Runner).
 */
export function startServer({ rootDir = process.cwd(), port = 3000 } = {}) {
    const resolvedRoot = path.resolve(rootDir);
    const server = http.createServer(createRouter({ rootDir: resolvedRoot, publicDir: PUBLIC_V14_DIR }));

    return new Promise((resolve, reject) => {
        server.on("error", reject);
        server.listen(port, "127.0.0.1", () => {
            const address = server.address();
            const actualPort = typeof address === "object" && address ? address.port : port;
            const url = `http://localhost:${actualPort}`;

            console.log(`json-api-builder-cli-flat (v1-derived · Backend / Frontend / Runner) running at ${url}`);
            console.log(`Scanning directory: ${resolvedRoot}`);

            resolve({ server, port: actualPort, url, rootDir: resolvedRoot });
        });
    });
}
