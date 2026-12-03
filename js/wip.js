import { state, rememberSite } from "./state.js";

document.querySelector(".wip-button")?.addEventListener("click", () => {
  state.site = "ch";
  rememberSite();
});
