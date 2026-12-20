# json-api-builder-cli-flat

A local, `npx`-runnable builder for creating **flat-JSON Hono API projects**.

The CLI's own management server uses only Node.js built-in HTTP and filesystem APIs. The Hono dependencies belong to the **generated application**, not to the CLI server.

## Quick start

```bash
mkdir my-flat-api
cd my-flat-api
npx json-api-builder-cli-flat
```

Open the local URL printed in the terminal. The default management-server port is `3000`.

Choose another port:

```bash
npx json-api-builder-cli-flat --port 4000
npx json-api-builder-cli-flat -p 4000
npx json-api-builder-cli-flat --port=4000
```

## Architecture boundary

```text
json-api-builder-cli-flat
│
├── CLI management server
│   └── Native Node.js HTTP (node:http)
│       ├── routes
│       ├── endpoints
│       ├── middleware
│       └── services
│
└── Generated project
    └── Hono application
        ├── app.js
        ├── routes.js
        ├── endpoints.js
        └── package.json
```

The CLI does not import Hono or `@hono/node-server`. It uses the versioned `sendInput` templates from `json-api-builder-input-templates` and the AST snippets from `json-api-builder-input-snippets` to generate Hono code. The generated project's `package.json` includes Hono dependencies.

## Source layout

The implementation starts from the highest version of the original CLI (`src/v1` and `public/v1`) in a separate repository. The original `json-api-builder-cli` project is not modified.

```text
src/v1/
├── boilerplates/
│   ├── app/                 # Send Input app/routes/endpoints templates
│   ├── packages/            # Generated package.json definition
│   └── public/              # Public starter definition and public asset location
├── middleware/
│   ├── file/                # File input validation
│   └── folder/              # Folder input validation
├── routes/                  # HTTP method + URL registration
├── endpoints/               # HTTP request/response handlers
├── services/                # Project, boilerplate and runner operations
├── fs/                      # Safe filesystem primitives
├── codegen/                 # AST rendering and snippet composition
├── runner/                  # Child-process and dependency operations
├── http/                    # Native HTTP helpers
├── router.js                # Native HTTP dispatcher
└── server.js                # Native HTTP server

public/v1/                  # Existing v1 builder and runner UI
```

### Request flow

```text
Node HTTP server
  → router.js
  → routes/<feature>.js
  → endpoints/<feature>/<operation>.js
  → middleware (when needed)
  → services/<feature>/
  → filesystem / code generation / runner
```

Routes register URLs. Endpoints terminate HTTP requests and responses. Services perform the actual work. Middleware validates or prepares reusable request input.

## Management API

All 19 operations from the original v1 route table are retained, with clearer URL grouping.

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/project` | Project information |
| GET | `/api/project/tree` | Read workspace tree |
| GET | `/api/project/file?path=...` | Read a file |
| POST | `/api/project/folders` | Create a folder |
| POST | `/api/project/files` | Create a file |
| PUT | `/api/project/file` | Update file content |
| DELETE | `/api/project/file?path=...` | Delete a file |
| POST | `/api/boilerplates/app` | Generate `app.js` |
| POST | `/api/boilerplates/routes` | Generate a `routes.js` file and hook it into its parent |
| POST | `/api/boilerplates/endpoints` | Generate an `endpoints.js` file and hook it into its parent |
| POST | `/api/boilerplates/package` | Generate the Hono project's `package.json` |
| GET | `/api/runner/status` | Runner status |
| POST | `/api/runner/start` | Start the generated application |
| POST | `/api/runner/stop` | Stop the generated application |
| POST | `/api/runner/fetch` | Proxy a request to the generated application |
| GET | `/api/runner/dependencies` | Check generated-project dependencies |
| POST | `/api/runner/dependencies/install` | Install dependencies |
| POST | `/api/runner/dependencies/reinstall` | Reinstall dependencies |
| GET | `/api/ui/starter` | Return the UI starter payload |

The retained v1 UI consumes the reorganized project and boilerplate URLs. The UI assets remain under `public/v1`.

## Template and snippet generation

The generator uses the `sendInput` flavor from the v2 packages:

- `json-api-builder-input-templates`: ESTree templates for `app.js`, `routes.js`, and `endpoints.js`, plus layout definitions.
- `json-api-builder-input-snippets`: reusable import and route-mount AST fragments used when a child `routes.js` or `endpoints.js` is created.
- `acorn` and `astring`: parse and print the generated JavaScript AST when wiring files together.

The Simple flavor remains available in the upstream template ecosystem and is not replaced by this flat project.

## Development

```bash
npm install
npm test
npm start
```

Node.js `>=18` is supported by the CLI package. The CLI management server has no Hono runtime dependency.

## Repository

The intended repository is:

`https://github.com/keshavsoft/json-api-builder-cli-flat`
# json-api-builder-cli-flat
