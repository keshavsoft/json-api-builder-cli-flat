#!/usr/bin/env node
import { startServer } from "../src/v1/index.js";

function parsePort(argv) {
  const index = argv.findIndex((arg) => arg === "--port" || arg === "-p");
  if (index !== -1 && argv[index + 1]) {
    const port = Number(argv[index + 1]);
    if (Number.isInteger(port) && port >= 0 && port <= 65535) return port;
  }
  const inline = argv.find((arg) => arg.startsWith("--port="));
  if (inline) {
    const port = Number(inline.slice("--port=".length));
    if (Number.isInteger(port) && port >= 0 && port <= 65535) return port;
  }
  return 3000;
}

startServer({ rootDir: process.cwd(), port: parsePort(process.argv.slice(2)) }).catch((error) => {
  console.error("Failed to start json-api-builder-cli-flat:", error.message);
  process.exitCode = 1;
});
