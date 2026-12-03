import { startPage } from "../site.js";
import { renderPost } from "../views/blog.js";

const id = new URLSearchParams(location.search).get("id") ?? "";

startPage({ view: "post", title: "News", render: () => renderPost(id) });
