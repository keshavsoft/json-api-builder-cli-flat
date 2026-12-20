/** The versioned ESTree templates are maintained by the input-templates package. */
import templatesPackage from "json-api-builder-input-templates/v2";

export const appBoilerplates = Object.freeze({
  app: templatesPackage.templates.app.sendInput,
  routes: templatesPackage.templates.routes.sendInput,
  endpoints: templatesPackage.templates.endPoints.sendInput,
  layouts: templatesPackage.layouts
});
