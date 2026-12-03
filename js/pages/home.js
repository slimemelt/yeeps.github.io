import { startPage } from "../site.js";
import { renderHome, resetFeatured, fitAboutText } from "../views/home.js";
import { renderHomeNews, fitHomeHeight } from "../views/blog.js";

const OLD_LINKS = { "#schedule": "/schedule/", "#watch": "/watch/", "#fundings": "/fundings/", "#news": "/news/", "#blog": "/news/" };

const old = OLD_LINKS[location.hash] ?? (location.hash.startsWith("#blog/") ? `/news/post/?id=${location.hash.slice(6)}` : null);
if (old) location.replace(old);

function fit() {
  fitAboutText();
  fitHomeHeight();
}

await startPage({
  view: "home",
  render() {
    renderHome();
    renderHomeNews();
  },
  onSwitch: resetFeatured,
});

addEventListener("resize", fit);
addEventListener("load", fit);
document.fonts?.ready.then(fit);
