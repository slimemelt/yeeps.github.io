import { startPage } from "../site.js";
import { fitFundingsText } from "../views/fundings.js";

await startPage({ view: "fund", title: "Fundings", render: () => requestAnimationFrame(fitFundingsText) });

addEventListener("resize", fitFundingsText);
document.fonts?.ready.then(fitFundingsText);
