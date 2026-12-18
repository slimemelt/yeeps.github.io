import { startPage } from "../site.js";
import { renderWatchSchedule } from "../views/schedule.js";
import { ensurePlayer } from "../views/player.js";
import { startViewerCount } from "../views/viewers.js";

ensurePlayer();
startViewerCount();
startPage({ view: "watch", title: "Watch", render: renderWatchSchedule });
