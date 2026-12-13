import { startPage } from "../site.js";
import { renderLineup } from "../views/lineup.js";

startPage({ view: "legal", title: "Lineup", render: renderLineup });
