export async function fetchInfo() {
    const response = await fetch("/api/project");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}
