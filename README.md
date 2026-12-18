# vtubermodel.wiki

A free, open wiki about VTuber models: commissioning, Live2D rigging, 3D/VRM, tracking, Warudo and streaming.
Written by [panekopanko](https://panekopanko.se). Built with [Hugo](https://gohugo.io) and the
[Blowfish](https://blowfish.page) theme.

Live at **https://vtubermodel.wiki/**

Spotted something wrong or out of date? Open an issue or a pull request.

## Running it

    git clone --recurse-submodules <repo>   # theme is a git submodule
    hugo server                             # http://localhost:1313 (Hugo extended)
    hugo --gc --minify                      # build to public/
    docker compose up -d --build            # nginx on 127.0.0.1:9007

## Where things live

| What | File |
|---|---|
| Wiki pages | `content/<section>/<page>.md` (section overview = `_index.md`) |
| Sidebar navigation + prev/next order | `data/nav.json` |
| Homepage cards | `data/home.json`, layout in `layouts/partials/home/custom.html` |
| Section hub cards (Commissioning, Live2D, …) | `data/hubs.json` → `{{< hub "live2d" >}}` |
| Interactive pages | `data/*.json` + `layouts/shortcodes/*.html` + `assets/js/wiki.js` |
| Wiki layout (sidebar / article / TOC) | `layouts/partials/wiki/` |
| Colours | `assets/css/schemes/cyberspace.css` |
| Styles | `assets/css/custom.css`: theme layer at the top, wiki layout and components below |
| Embedded YouTube videos | `data/videos.json` (top of a page, keyed by URL) or `{{< video >}}` inline |

### Shortcodes

| Shortcode | Used on | Data |
|---|---|---|
| `hub "<section>"` | section overviews | `hubs.json` |
| `checklist` | `/buying/before-you-buy/` | `checklist.json` (progress saved in localStorage) |
| `checklist data="model_check" key="…"` | `/buying/checking-the-model/` | `model_check.json` |
| `estimator` | `/buying/cost-estimator/` | `estimator.json` |
| `scope` | `/buying/scope-document/` | `scope.json` (form saved in localStorage, print to PDF) |
| `blueprints` | `/warudo/blueprints/` | `blueprints.json` |
| `resources` | `/resources/` | `resources.json` |
| `pipeline` | `/pipeline/` | `pipeline.json` |
| `faceparams` | `/live2d/face-parameters/` | `faceparams.json` |
| `physics` | `/live2d/physics/` | `physics.json` |
| `tracking-options` | `/tracking/` | `tracking.json` |
| `live2d-resources` | `/live2d/resources/` | `live2d_resources.json` |
| `video id="…" title="…" author="…" authorUrl="…"` | anywhere | click-to-load YouTube card |

### Adding a page

1. Create `content/<section>/<slug>.md` with `title` and `description` front matter (`seoTitle` optional).
2. Add it to the right section in `data/nav.json`. That controls the sidebar and previous/next links.
   The front-matter `weight` only affects "Pages in this section" lists.

## Old URLs

The previous version of the site served `/live2d/perfectsync`; Hugo serves `/live2d/perfectsync/`. nginx's
`try_files $uri $uri/` redirects the old form. Renamed pages keep their old address with `aliases` in their front matter.

## License

- **Code** (layouts, shortcodes, scripts, styles, config): [MIT](LICENSE)
- **Written content** (`content/`, `data/`, `static/downloads/`): [CC BY-SA 4.0](LICENSE-CONTENT). Reuse and adapt it, credit "vtubermodel.wiki by panekopanko" with a link, and share changes under the same license.
- **Artwork** (`assets/img/`, `static/live2dgifs/`, logos and icons): all rights reserved.

See [LICENSE](LICENSE) for details. The Blowfish theme has its own MIT license.
