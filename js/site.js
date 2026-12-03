import { $, stage } from "./dom.js";
import { SITES } from "./config.js";
import { state, rememberSite, siteName } from "./state.js";
import { loadContent, onContentChange } from "./content.js";
import { initMenu, setMenuOpen, placeUnderline } from "./menu.js";
import { whileLoading } from "./loader.js";
import "./wip.js";

const toggle = $("site-toggle");

export function setTitle(text) {
  document.title = text;
  const heading = $("page-title");
  if (heading) heading.textContent = text;
}

export async function startPage({ view, title = "", render = () => {}, onSwitch = () => {} }) {
  function update() {
    stage.dataset.site = state.site;
    document.documentElement.dataset.site = state.site;
    const other = state.site === "ch" ? SITES.ds.name : SITES.ch.name;
    toggle.setAttribute("aria-pressed", state.site === "ds");
    toggle.setAttribute("aria-label", `Switch to ${other}`);
    setTitle((title ? `${title} - ` : "") + siteName());
    render();
  }

  toggle.addEventListener("click", () => {
    state.site = state.site === "ch" ? "ds" : "ch";
    rememberSite();
    setMenuOpen(false);
    onSwitch();
    update();
  });

  onContentChange((site) => site === state.site && update());
  initMenu();
  placeUnderline(view);
  whileLoading(new Promise((done) => (document.readyState === "complete" ? done() : addEventListener("load", done))));
  await whileLoading(loadContent());
  update();
}
