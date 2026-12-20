# Architecture — JSON API Builder CLI Flat

This repository is a standalone project derived from the highest implementation in the original CLI (`src/v1`, `public/v1`). The original repository is not changed.

## Two runtime layers

- **CLI management server:** native `node:http`; no Hono or Express is used by the CLI server.
- **Generated application:** Hono, generated from the versioned Send Input ESTree templates and snippets supplied by `json-api-builder-input-templates` and `json-api-builder-input-snippets`.

## Source tree

```text
src/v1/
├── boilerplates/
│   ├── packages/       # Generated package.json definitions
│   ├── app/            # Send Input app/routes/endpoints ESTree templates
│   └── public/         # Generated public starter and CLI public directory
├── middleware/
│   ├── folder/         # Folder request validation
│   └── file/           # File request validation
├── routes/             # HTTP method + URL registration by feature
├── endpoints/          # HTTP request/response handlers; terminal HTTP layer
├── services/           # Project, runner and boilerplate operations
├── fs/                 # Safe filesystem primitives
├── codegen/            # ESTree snippet composition and rendering
├── runner/             # Child process and dependency operations
├── http/               # Native HTTP request/response/static helpers
├── router.js           # Native Node HTTP dispatcher
└── server.js           # Native Node HTTP server
```

## Request flow

```text
Node HTTP server
  └── router.js
       └── routes/<feature>.js
            └── endpoints/<feature>/<operation>.js
                 ├── middleware/<file-or-folder>/
                 └── services/<feature>/
                      └── filesystem / runner / codegen implementation
```

Routes only register method + URL. Endpoints terminate the HTTP request and response. Services perform the work. Middleware is reusable input preparation/validation, not a replacement for services.

## URL map

| Method | URL | Operation |
|---|---|---|
| GET | `/api/project` | Project information |
| GET | `/api/project/tree` | Project tree |
| GET | `/api/project/file?path=...` | Read file |
| POST | `/api/project/folders` | Create folder |
| POST | `/api/project/files` | Create file |
| PUT | `/api/project/file` | Update file |
| DELETE | `/api/project/file?path=...` | Delete file |
| POST | `/api/boilerplates/app` | Generate app.js |
| POST | `/api/boilerplates/routes` | Generate routes.js |
| POST | `/api/boilerplates/endpoints` | Generate endpoints.js |
| POST | `/api/boilerplates/package` | Generate package.json |
| GET | `/api/runner/status` | Runner status |
| POST | `/api/runner/start` | Start generated app |
| POST | `/api/runner/stop` | Stop generated app |
| POST | `/api/runner/fetch` | Fetch a generated-app endpoint |
| GET | `/api/runner/dependencies` | Check generated-app dependencies |
| POST | `/api/runner/dependencies/install` | Install dependencies |
| POST | `/api/runner/dependencies/reinstall` | Reinstall dependencies |
| GET | `/api/ui/starter` | Return public starter payload |

All 19 operations from the source v1 route table are retained under the new URL organization.

## Send Input template generation

The app, routes and endpoints boilerplate endpoints render the `sendInput` ESTree templates from the v2 input-templates package. When a generated child file is added, `hookRouteIntoParent.js` uses the matching v2 Send Input snippets to add its import and mount call. For a `routes.js` parent, the mount is inserted inside the exported factory before its return statement; for `app.js`, it is inserted at module scope before the default export.

## Safety and behavior

- Workspace paths are resolved through `fs/resolveSafePath.js` to prevent path traversal.
- File creation does not overwrite an existing file.
- Explicit file updates use the PUT endpoint.
- The original public v1 UI is retained, with its API calls updated to the new URL map.
