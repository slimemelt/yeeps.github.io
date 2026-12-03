import { startPage } from "../site.js";
import { openAdmin } from "../admin/index.js";

await startPage({ view: "admin", title: "Admin" });
openAdmin();
