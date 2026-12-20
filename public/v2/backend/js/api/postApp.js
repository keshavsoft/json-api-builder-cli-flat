export async function postApp() {
    const response = await fetch("/api/boilerplates/app", { method: "POST" });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || `HTTP ${response.status}`);
    return data;
}
