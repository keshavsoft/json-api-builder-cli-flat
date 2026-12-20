/** Validates file path and content inputs before filesystem services run. */
export function validateFilePath(path) {
  if (typeof path !== "string" || !path.trim()) throw new Error("File path is required.");
  return path.trim();
}

export function validateFileContent(content) {
  if (typeof content !== "string") throw new Error("File content must be a string.");
  return content;
}
