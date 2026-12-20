import fs from "node:fs";
import path from "node:path";
import { parse } from "acorn";
import snippetsPackage from "json-api-builder-input-snippets/v1";
import { buildBlankLines } from "./buildBlankLines.js";
import { renderTemplate } from "./renderTemplate.js";

const { snippets } = snippetsPackage;

function applySnippetValues(node, values) {
  if (Array.isArray(node)) return node.map((item) => applySnippetValues(item, values));
  if (!node || typeof node !== "object") return node;
  const result = {};
  for (const [key, value] of Object.entries(node)) {
    if (typeof value === "string") {
      result[key] = Object.hasOwn(values, value)
        ? values[value]
        : Object.entries(values).reduce((text, [placeholder, replacement]) => text.replaceAll(placeholder, replacement), value);
    } else {
      result[key] = applySnippetValues(value, values);
    }
  }
  return result;
}

/** Hooks a generated Send Input routes.js/endpoints.js into its parent using packaged ESTree snippets. */
export function hookRouteIntoParent(rootDir, folderRelPath, targetFile = "routes.js") {
  const parts = folderRelPath.split("/").filter(Boolean);
  if (parts.length === 0) return { hooked: false, reason: "No folder path provided." };

  const segment = parts.at(-1);
  const parentParts = parts.slice(0, -1);
  const isTopLevel = parentParts.length === 0;
  const parentRelPath = isTopLevel ? "app.js" : `${parentParts.join("/")}/routes.js`;
  const parentAbsPath = path.resolve(rootDir, parentRelPath);
  if (!fs.existsSync(parentAbsPath)) {
    return { hooked: false, parent: parentRelPath, reason: `${parentRelPath} does not exist yet.` };
  }

  const parentKind = isTopLevel ? "app" : "routes";
  const importPath = `./${segment}/${targetFile}`;
  const routePath = `/${segment}`;
  const suffix = targetFile === "endpoints.js" ? "Endpoints" : "Routes";
  const localName = `${segment.replace(/[^a-zA-Z0-9_$]/g, "_")}${suffix}`;
  const source = fs.readFileSync(parentAbsPath, "utf8");
  const ast = parse(source, { ecmaVersion: "latest", sourceType: "module" });

  const alreadyImported = ast.body.some((statement) => statement.type === "ImportDeclaration" && statement.source?.value === importPath);
  if (alreadyImported) return { hooked: false, parent: parentRelPath, reason: `Already hooked (${importPath}).` };

  const snippetSet = snippets[parentKind];
  const values = {
    "__LOCAL_NAME__": localName,
    "__IMPORT_PATH__": importPath,
    "__ROUTE_PATH__": routePath
  };
  const importNode = applySnippetValues(structuredClone(snippetSet.import), values);
  const mountNode = applySnippetValues(structuredClone(snippetSet.mount), values);

  let lastImportIndex = -1;
  for (let i = 0; i < ast.body.length; i += 1) {
    if (ast.body[i].type === "ImportDeclaration") lastImportIndex = i;
  }
  ast.body.splice(lastImportIndex + 1, 0, importNode);

  if (parentKind === "routes") {
    const exportedFunction = ast.body.find((statement) =>
      statement.type === "ExportDefaultDeclaration" && statement.declaration?.type === "FunctionDeclaration"
    );
    if (!exportedFunction) throw new Error(`${parentRelPath} does not export a Send Input route factory.`);
    const body = exportedFunction.declaration.body.body;
    const returnIndex = body.findIndex((statement) => statement.type === "ReturnStatement");
    if (returnIndex >= 0) body.splice(returnIndex, 0, mountNode);
    else body.push(mountNode);
  } else {
    const exportIndex = ast.body.findIndex((statement) => statement.type === "ExportDefaultDeclaration");
    if (exportIndex >= 0) ast.body.splice(exportIndex, 0, mountNode);
    else ast.body.push(mountNode);
  }

  const rendered = renderTemplate(ast, {
    indent: "  ",
    lineEnd: "\n",
    leadingBlankLines: 0,
    trailingNewline: false,
    blankLinesBefore: buildBlankLines(ast)
  });
  fs.writeFileSync(parentAbsPath, rendered, "utf8");
  return { hooked: true, parent: parentRelPath, localName, importPath, routePath, flavor: "sendInput" };
}
