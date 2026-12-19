import { startPage } from "../site.js";
import { renderWatchSchedule } from "../views/schedule.js";
import { ensurePlayer } from "../views/player.js";
import { startViewerCount } from "../views/viewers.js";
import { startControls } from "../views/controls.js";

ensurePlayer();
startControls();
startViewerCount();
startPage({ view: "watch", title: "Watch", render: renderWatchSchedule });
