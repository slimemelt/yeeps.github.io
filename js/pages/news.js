import { startPage } from "../site.js";
import { renderNewsList } from "../views/blog.js";

startPage({ view: "blog", title: "News", render: renderNewsList });
