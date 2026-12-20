import { getProjectInfo } from "../endpoints/project/getProjectInfo.js";
import { getProjectTree } from "../endpoints/project/getProjectTree.js";
import { getProjectFile } from "../endpoints/project/getProjectFile.js";
import { createProjectFolder } from "../endpoints/project/createProjectFolder.js";
import { createProjectFile } from "../endpoints/project/createProjectFile.js";
import { updateProjectFile } from "../endpoints/project/updateProjectFile.js";
import { deleteProjectFile } from "../endpoints/project/deleteProjectFile.js";

export function registerProjectRoutes(routes) {
  routes["GET /api/project"] = getProjectInfo;
  routes["GET /api/project/tree"] = getProjectTree;
  routes["GET /api/project/file"] = getProjectFile;
  routes["POST /api/project/folders"] = createProjectFolder;
  routes["POST /api/project/files"] = createProjectFile;
  routes["PUT /api/project/file"] = updateProjectFile;
  routes["DELETE /api/project/file"] = deleteProjectFile;
}
