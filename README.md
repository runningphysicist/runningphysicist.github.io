# Vikash Mittal | Academic Website

Research, publications, academic activities and more, in English and Hindustani.

**[Visit the website →](https://runningphysicist.github.io/)**

## About

I am a theoretical physicist at the Institute of Physics, Polish Academy of Sciences, Warsaw. My interests include quantum information, quantum walks and few-body dynamics.

The website brings together my research, publications, talks and research visits, academic journey, news and contact information.

## Updating the website

The site is built with HTML, CSS and JavaScript. The layout and behavior are in [`index.html`](./index.html); regular content updates can be made in these separate files:

| What to update | File |
| --- | --- |
| Home-page biography, position and research interests | [`home.js`](./home.js) |
| Research themes, descriptions and summaries | [`research.js`](./research.js) |
| Publications and citations | [`publications.bib`](./publications.bib) |
| Publication illustrations and PDF links | [`content.js`](./content.js) |
| Talks, research visits and map locations | [`activities.js`](./activities.js) |
| Academic timeline, teaching, service, awards and skills | [`cv.js`](./cv.js) |
| News and home-page highlights | [`news.js`](./news.js) |
| Contact text, address and form endpoint | [`contact.js`](./contact.js) |

### Common updates

- **Biography:** Each string in `homeBio` is a separate paragraph. Update both language versions.
- **Publication:** Add the journal's BibTeX entry to [`publications.bib`](./publications.bib). Keep its key consistent with [`content.js`](./content.js), and add an `eprint` field to show an arXiv link. To link a local PDF, place it in [`assets/papers/`](./assets/papers/) and add its path under the same key in `publicationExtras`.
- **Talk or visit:** Copy an entry in [`activities.js`](./activities.js) and use `talks` or `visits` as its type. For a map pin, add or reuse a place in `places` and set `mapPlace` to its ID. The map shows all mapped places; the filters narrow the timeline.
- **CV:** Add dated entries in [`cv.js`](./cv.js), with English and Hindi text and a `research` or `education` type. Set `teaching: true` on the Ph.D. entry to show the teaching list there. Replace [`assets/cv.pdf`](./assets/cv.pdf) to update the downloadable CV.
- **News:** Copy an entry in [`news.js`](./news.js) and set `featured: true` to also show it on the home page.

Keep the commas and existing HTML tags when editing entries, and update both languages where available. The character illustrations are reusable SVGs in [`assets/characters/`](./assets/characters/).

## Preview and publish

From the repository folder, start a local server:

```bash
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/) to preview. An internet connection is needed for externally loaded fonts, styling, maps and mathematics rendering.

Before editing, sync with GitHub to pick up any changes made there. After reviewing your updates, commit and push them to `main` using VS Code or Git. If the local and GitHub copies have diverged, reconcile them before pushing rather than force-pushing.

This is a public repository: do not add passwords, tokens or other secrets.
