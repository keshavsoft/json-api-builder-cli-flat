import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createFile } from "../../src/v1/fs/createFile.js";
import { createFolder } from "../../src/v1/fs/createFolder.js";
import { readFileContent } from "../../src/v1/fs/readFileContent.js";
import { writeFileContent } from "../../src/v1/fs/writeFileContent.js";
import { deleteFile } from "../../src/v1/fs/deleteFile.js";

test("filesystem services create, read, update and delete within the workspace", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "flat-cli-test-"));
  try {
    assert.equal(createFolder(root, "data").created, true);
    assert.equal(createFile(root, "data/items.json", "[]").created, true);
    assert.equal(readFileContent(root, "data/items.json").content, "[]");
    writeFileContent(root, "data/items.json", "[1]");
    assert.equal(readFileContent(root, "data/items.json").content, "[1]");
    assert.equal(deleteFile(root, "data/items.json").deleted, true);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("filesystem services reject paths outside the workspace", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "flat-cli-test-"));
  try {
    assert.throws(() => createFile(root, "../escape.txt"), /escapes project root/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
