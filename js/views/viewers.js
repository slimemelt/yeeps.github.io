import { $ } from "../dom.js";
import { API_BASE } from "../config.js";

const PING_MS = 30_000;
const id = crypto.randomUUID();
const pill = $("viewers");
const label = $("viewer-count");

function show(count) {
  pill.hidden = !count || $("player").classList.contains("has-error");
  label.textContent = `${count} watching`;
}

async function ping() {
  try {
    const response = await fetch(`${API_BASE}/viewers`, { method: "POST", body: JSON.stringify({ id }) });
    if (!response.ok) throw new Error(response.statusText);
    show((await response.json()).count);
  } catch {
    show(0);
  }
}

export function startViewerCount() {
  ping();
  setInterval(ping, PING_MS);
  window.addEventListener("pagehide", () => navigator.sendBeacon(`${API_BASE}/viewers`, JSON.stringify({ id, leave: true })));
}
