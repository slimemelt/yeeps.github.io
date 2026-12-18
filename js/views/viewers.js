import { $ } from "../dom.js";
import { API_BASE } from "../config.js";

const CHECK_MS = 30_000;
const pill = $("viewers");
const label = $("viewer-count");

async function check() {
  const response = await fetch(`${API_BASE}/viewers`).catch(() => null);
  const { online, count } = response?.ok ? await response.json() : {};
  pill.hidden = !online || !count;
  label.textContent = `${count} watching`;
}

export function startViewerCount() {
  check();
  setInterval(check, CHECK_MS);
}
