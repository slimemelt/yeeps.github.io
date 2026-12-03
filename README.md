# Yeeps Channel site

Static site for yeeps.bloomnetworks.net: Channel / Don't Sleep, schedule, Watch (HLS), Fundings, Terms, Privacy, DMCA, the Pin Toss game and a small admin editor.

## Layout

Every page is its own HTML file, so nothing from one page can show up on another:

- `index.html` - home
- `schedule/`, `watch/`, `fundings/`, `news/`, `news/post/` - one folder per page, each with an `index.html`
- `dmca/`, `terms/`, `privacy/` - legal pages
- `admin/` - the content editor
- `pintoss/` - the Pin Toss game
- `css/` - `base` (colours, reset), `stage` (artboard scaling), `layout` (positioned art, from the Figma export), then one file per page
- `js/site.js` - shared setup every page runs: the Channel / Don't Sleep switch, the menu, the loader and the content
- `js/pages/` - one small file per page that picks what to draw
- `js/views/` - the drawing code (home, schedule, news, player, fundings)
- `js/admin/` - the editor, only loaded on `/admin/`
- `content/` - `channel.json`, `dont-sleep.json` (shows, schedule, text)
- `assets/` - `img/` artwork, `pintoss/` game sounds

The header, menu and footer are copied into each page. If you change one of them, change it in every `index.html`.

## Run locally

ES modules need http, not `file://`:

    python3 -m http.server 8000

## Content and the admin

`js/config.js` holds `API_BASE`. Empty: the admin at `/admin/` needs no login and saves to localStorage (preview only). Set it to the deployed Worker URL (see `../worker`) for real login and shared saves.

## Short links

Redirects such as `yeeps.bloomnetworks.net/discord` are managed in the admin (Redirects tab) and stored by the Worker. GitHub Pages serves `404.html` for any path that doesn't exist. It sends old `/news/<post>` links to `/news/post/?id=<post>`, otherwise it asks the Worker for the saved links and forwards the visitor, or shows "Page not found". The same `404.html` lives in the Bloom and Monarch repos.

## Deploy (GitHub Pages)

1. Push this folder as its own repo under `slimemelt` (the `slimemelt.github.io` repo is already used by another project).
2. Settings > Pages > deploy from `main` / root. `CNAME` is already `yeeps.bloomnetworks.net`.
3. At Spaceship DNS add `CNAME yeeps -> slimemelt.github.io`.
