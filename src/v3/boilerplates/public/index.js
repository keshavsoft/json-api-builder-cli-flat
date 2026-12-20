import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const publicDirectory = path.resolve(here, "../../../../public/v3");

export const pageSpec = Object.freeze({
  type: "document",
  title: "Flat JSON API",
  description: "Starter page for a generated flat-JSON API project."
});

export function getIndexHtml() {
  return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Flat JSON API</title>\n</head>\n<body>\n  <main>\n    <h1>Flat JSON API</h1>\n    <p>Your generated API project is ready.</p>\n  </main>\n</body>\n</html>\n`;
}
