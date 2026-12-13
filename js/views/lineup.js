import { $, escapeHtml as e } from "../dom.js";
import { getContent } from "../content.js";
import { state } from "../state.js";

export function renderLineup() {
  const sections = [];
  for (const entry of getContent(state.site).lineup) {
    if (entry.type === "heading") {
      sections.push({ title: entry.text, names: [] });
    } else if (entry.name.trim()) {
      if (!sections.length) sections.push({ title: "", names: [] });
      sections.at(-1).names.push(entry);
    }
  }
  $("lineup").innerHTML = sections
    .map(
      ({ title, names }) =>
        (title ? `<h2>${e(title)}</h2>` : "") +
        `<ul>${names
          .map((entry) => `<li>${e(entry.name)}${entry.upcoming ? ' <span class="soon">Upcoming</span>' : ""}</li>`)
          .join("")}</ul>`
    )
    .join("");
}
