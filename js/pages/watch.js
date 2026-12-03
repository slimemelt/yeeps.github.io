import { startPage } from "../site.js";
import { renderScheduleRows } from "../views/schedule.js";
import { ensurePlayer } from "../views/player.js";

ensurePlayer();
startPage({ view: "watch", title: "Watch", render: renderScheduleRows });
