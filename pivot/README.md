# PIVOT case study

Standalone case-study site for the PIVOT prototype. No build step, no dependencies.

## Run locally
Open `index.html` in a browser (fonts load from Google Fonts, so be online).

## Folder
- `index.html`, `css/style.css`, `js/main.js`: the case study
- `prototype/index.html`: a copy of the prototype plus a small hook so the gallery can jump to screens. The original `pivot-prototype.html` is untouched.

## Edit
- "Back to portfolio" (last section of `index.html`) links to `../`. Change its `href` to your portfolio URL.
- Screen captions live in the `GAL`, `JOURNEY` and `MOMENT` arrays in `js/main.js`.

## Deploy on GitHub Pages
Push the folder contents to a repo, then Settings > Pages > deploy from the main branch (root). For an offline copy, download the three Google Fonts and reference them locally.
