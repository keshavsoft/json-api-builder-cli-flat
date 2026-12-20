/** Validates folder path input before filesystem services run. */
export function validateFolderPath(path) {
  if (typeof path !== "string" || !path.trim()) throw new Error("Folder path is required.");
  return path.trim();
}
