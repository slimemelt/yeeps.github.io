import { startPage } from "../site.js";
import { renderSchedulePage } from "../views/schedule.js";

startPage({ view: "schedule", title: "Schedule", render: renderSchedulePage });
