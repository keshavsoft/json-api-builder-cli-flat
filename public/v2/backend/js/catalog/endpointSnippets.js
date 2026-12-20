export const ENDPOINT_SNIPPETS = [
    {
        id: "store.readAll",
        label: "json-file-operations-store · readAll (GET /)",
        build: () => [
            'import { Hono } from "hono";',
            'import JsonFileStore from "json-file-operations-store";',
            "",
            "export default function routes(input = {}) {",
            "    const app = new Hono();",
            "    const dataStore = new JsonFileStore();",
            '    dataStore.configure({ dataRoot: input.dataRoot || "./data" });',
            '    const resource = dataStore.resource("items");',
            "",
            '    app.get("/", async (c) => {',
            "        const rows = await resource.readAll();",
            "        return c.json(rows);",
            "    });",
            "",
            "    return app;",
            "}"
        ].join("\n")
    },
    {
        id: "store.append",
        label: "json-file-operations-store · append (POST /)",
        build: () => [
            'import { Hono } from "hono";',
            'import JsonFileStore from "json-file-operations-store";',
            "",
            "export default function routes(input = {}) {",
            "    const app = new Hono();",
            "    const dataStore = new JsonFileStore();",
            '    dataStore.configure({ dataRoot: input.dataRoot || "./data" });',
            '    const resource = dataStore.resource("items");',
            "",
            '    app.post("/", async (c) => {',
            "        const body = await c.req.json();",
            "        const created = await resource.append(body);",
            "        return c.json(created, 201);",
            "    });",
            "",
            "    return app;",
            "}"
        ].join("\n")
    },
    {
        id: "masters.ledger",
        label: "tally-masters · Ledger",
        build: () => [
            'import { Hono } from "hono";',
            'import { Ledger } from "tally-masters";',
            "",
            "const hono = new Hono();",
            "",
            'hono.get("/", async (c) => {',
            "    try {",
            "        const data = await Ledger();",
            "        return c.json(data);",
            "    } catch (err) {",
            "        return c.json({ ok: false, error: err.message }, 502);",
            "    }",
            "});",
            "",
            "export default hono;"
        ].join("\n")
    },
    {
        id: "masters.stockItem",
        label: "tally-masters · StockItem",
        build: () => [
            'import { Hono } from "hono";',
            'import { StockItem } from "tally-masters";',
            "",
            "const hono = new Hono();",
            "",
            'hono.get("/", async (c) => {',
            "    try {",
            "        const data = await StockItem();",
            "        return c.json(data);",
            "    } catch (err) {",
            "        return c.json({ ok: false, error: err.message }, 502);",
            "    }",
            "});",
            "",
            "export default hono;"
        ].join("\n")
    },
    {
        id: "masters.unit",
        label: "tally-masters · Unit",
        build: () => [
            'import { Hono } from "hono";',
            'import { Unit } from "tally-masters";',
            "",
            "const hono = new Hono();",
            "",
            'hono.get("/", async (c) => {',
            "    try {",
            "        const data = await Unit();",
            "        return c.json(data);",
            "    } catch (err) {",
            "        return c.json({ ok: false, error: err.message }, 502);",
            "    }",
            "});",
            "",
            "export default hono;"
        ].join("\n")
    }
];
