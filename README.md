# MigraCue website

Plain HTML, built by one script. No framework, no cookies. Visitor counter: `static/count.js` to Mixpanel, on when `COUNTER` (a GitHub secret) is set at build time.

- `npm run check` builds into `out/` and checks links, pictures, titles and structured data. A push to `main` does the same and publishes.
- `site.config.mjs`: address and fixed facts. All other words are in `content/i18n/<language>.json`; prices, store countries and addresses per language in `content/i18n/markets.json`. **Moving to another domain:** change `SITE` here and `static/CNAME`.
- `content/articles/*.md`: the guides. `[[id]]` after a sentence is a source from `content/sources.json`; `{{diagram:x}}` is drawn in `tools/figures.mjs`; `{{printable:x}}` shows a PDF from `static/printables/`.
- A new guide: add the file, a line in `content/plan.json`, its sources, and the two pictures in `static/img/scenes` and `static/img/og`.
- Languages: English at the root, the others under `/de/`, `/fr/`, `/es/`, `/it/`, `/pt-br/`, `/nl/`, `/da/`, `/sv/`, `/ja/`, `/ko/`. A language appears when its texts (`content/i18n/<language>.json`, `.plan.json`) and all its articles (`content/i18n/<language>/`) are there. Links inside the articles always use the English address; the builder changes them. The two guides about US law are English only. A change of a medical fact in English must be made in every language.
- Rules for the text: every medical, legal or numeric statement has a source. No invented reviews, users, numbers or experts. The app is not a medical device and does not predict migraines.

The library of source texts, the proof list for every statement and the picture and PDF scripts are not in this repository (they contain other people's texts): a private folder.
