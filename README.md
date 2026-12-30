# runningphysicist.github.io

## Updating the site

The layout and behavior are in `index.html`; routine updates belong in these files:

- `home.js`: home-page role, biography and research interests, in English and Hindi. Each string in `homeBio` is a separate paragraph.
- `research.js`: research themes, descriptions and summaries.
- `publications.bib`: bibliography. Use journal BibTeX exports for published papers; retain the entry key used in `content.js` and add an `eprint` for the arXiv link. `content.js` holds optional publication illustrations and PDF links.
- `activities.js`: conference talks, posters, research visits and map places. Use `talks` or `visits` as the entry type; for a map pin, set `mapPlace` to an ID from `places`. The map always shows all mapped places, while the filters narrow the year-grouped timeline.
- `cv.js`: career and education timeline, Ph.D. teaching courses, dated service/outreach, awards and skills. Timeline entries need English and Hindi text, dates, a `research` or `education` type, and an optional institution `url`. Mark the Ph.D. entry with `teaching: true` to show the teaching list there. Entries are sorted by their start dates: use the existing formats such as `Mar 2021`, `Jul 04–14, 2015`, `2018 – 2019`, `Mar 2026 – present`, or `Ongoing`.
- `news.js`: news entries; set `featured: true` to also show an item on Home.
- `contact.js`: contact text, institution, address and Formspree endpoint.

Copy an existing entry when adding one, keep the commas between entries, and update both language versions where available. Some text, including the home biography, research summaries, CV awards and news, supports HTML; preserve the existing tags and links when editing it. These files are public, so do not put secrets in them.

Preview from this folder with `python3 -m http.server 8000`, then open `http://localhost:8000/`. Review and commit the changed files when ready.
