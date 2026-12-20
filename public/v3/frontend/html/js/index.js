import MonacoEditor from "../monaco/MonacoEditor.js";

const channel = new BroadcastChannel("json-api-builder-cli-flat");

const SAMPLES = {
    menu: {
        brand: "KeshavSoft API",
        items: [
            { label: "Home", href: "/" },
            { label: "Ledgers", href: "/receipts/show" },
            { label: "Stock Items", href: "/stock/show" }
        ]
    },
    table: {
        title: "Ledgers",
        columns: ["tallyName", "parent", "closingbalance"],
        rows: [
            { tallyName: "3F Industries Ltd", parent: "Sundry Debtors", closingbalance: 86567 }
        ]
    },
    card: {
        title: "Tally Summary",
        subtitle: "Live snapshot",
        text: "Connected to TallyPrime via Hono API.",
        buttonLabel: "Load Ledgers",
        buttonHref: "/receipts/show"
    }
};

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildHtml(component, data) {
    if (component === "menu") {
        const items = (data.items ?? []).map((item) =>
            `            <li class="nav-item"><a class="nav-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`
        ).join("\n");
        return `<nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3">\n    <a class="navbar-brand" href="/">${escapeHtml(data.brand ?? "App")}</a>\n    <div class="collapse navbar-collapse">\n        <ul class="navbar-nav me-auto">\n${items}\n        </ul>\n    </div>\n</nav>`;
    }

    if (component === "table") {
        const cols = data.columns ?? [];
        const ths = cols.map((c) => `            <th>${escapeHtml(c)}</th>`).join("\n");
        const trs = (data.rows ?? []).map((row) => {
            const tds = cols.map((c) => `            <td>${escapeHtml(row[c])}</td>`).join("\n");
            return `        <tr>\n${tds}\n        </tr>`;
        }).join("\n");
        return `<section class="container py-3">\n    <h2>${escapeHtml(data.title ?? "Table")}</h2>\n    <table class="table table-striped table-bordered">\n        <thead>\n        <tr>\n${ths}\n        </tr>\n        </thead>\n        <tbody>\n${trs}\n        </tbody>\n    </table>\n</section>`;
    }

    return `<div class="card" style="max-width: 24rem;">\n    <div class="card-body">\n        <h5 class="card-title">${escapeHtml(data.title ?? "Card")}</h5>\n        <h6 class="card-subtitle mb-2 text-muted">${escapeHtml(data.subtitle ?? "")}</h6>\n        <p class="card-text">${escapeHtml(data.text ?? "")}</p>\n        <a href="${escapeHtml(data.buttonHref ?? "#")}" class="btn btn-primary">${escapeHtml(data.buttonLabel ?? "Open")}</a>\n    </div>\n</div>`;
}

let jsonEditor = null;
let htmlEditor = null;

async function boot() {
    const select = document.getElementById("componentSelectId");
    const jsonStatus = document.getElementById("htmlJsonStatusId");
    const htmlStatus = document.getElementById("htmlOutputStatusId");
    const bottomStatus = document.getElementById("htmlBottomStatusId");
    const targetFileEl = document.getElementById("htmlTargetFileId");

    jsonEditor = new MonacoEditor({
        elementId: "jsonInputEditorId",
        language: "json",
        value: JSON.stringify(SAMPLES.menu, null, 2)
    });
    htmlEditor = new MonacoEditor({
        elementId: "htmlOutputEditorId",
        language: "html",
        value: buildHtml("menu", SAMPLES.menu)
    });

    await Promise.all([jsonEditor.initialize(), htmlEditor.initialize()]);

    select.addEventListener("change", () => {
        const key = select.value;
        const sample = SAMPLES[key] ?? SAMPLES.menu;
        jsonEditor.setValue(JSON.stringify(sample, null, 2));
        htmlEditor.setValue(buildHtml(key, sample));
        jsonStatus.textContent = `Loaded ${key} sample`;
    });

    document.getElementById("generateHtmlBtnId").addEventListener("click", () => {
        try {
            const parsed = JSON.parse(jsonEditor.getValue());
            const html = buildHtml(select.value, parsed);
            htmlEditor.setValue(html);
            htmlStatus.textContent = `Generated ${html.split("\n").length} lines`;
            jsonStatus.textContent = "Valid JSON";
        } catch (err) {
            jsonStatus.textContent = `JSON error: ${err.message}`;
        }
    });

    document.getElementById("saveHtmlBtnId").addEventListener("click", async () => {
        const name = prompt("Save HTML file inside public/ as:", "component.html");
        if (!name) return;
        const clean = name.replace(/^public[\\/]+/, "").replace(/^[/\\]+/, "");
        const relPath = `public/${clean}`;

        await fetch("/api/project/folders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ path: "public" })
        });
        await fetch("/api/project/files", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ path: relPath })
        });
        const res = await fetch("/api/project/file", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ path: relPath, content: htmlEditor.getValue() })
        });

        if (res.ok) {
            targetFileEl.textContent = relPath;
            bottomStatus.textContent = `Saved ${relPath}`;
            channel.postMessage({
                type: "FILE_SAVED",
                time: new Date().toLocaleTimeString(),
                path: relPath,
                snippet: `HTML Builder (${select.value})`
            });
        } else {
            bottomStatus.textContent = `Failed to save ${relPath}`;
        }
    });
}

boot();
