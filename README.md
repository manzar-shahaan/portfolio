# manzar-shahaan/portfolio

<p align="center"><em>my corner of the internet — a zero-framework personal portfolio in plain HTML, CSS, and JavaScript.</em></p>

<!-- TODO: add live URL -->

A small static site: a resume-style home page, a projects page with course deliverables, and a case study page documenting the Yatzy game built across two assignments. It's here for anyone who wants to see my work — and as a working demonstration that a clean, responsive site doesn't need a framework.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Resume-style home page: profile, skills, education, and experience. |
| `projects.html` | Project write-ups with a screenshot gallery and links to each deliverable. |
| `PD2/yatzy.html` | Yatzy game case study: the client-side build (assignment 1) and the client-server rebuild (assignment 2). |
| `PD3/triage.html` | Hospital Triage App case study: stack, schema and ERD, REST endpoints, transactions, and the front end. |

## How it's built

- Shared `header.html` and `footer.html` partials, injected at runtime by `script.js` using `fetch()` — with relative paths rewritten so the same partials work from subfolders.
- Color-scheme-aware theming through `prefers-color-scheme`: dark mode is a black background with white text, light mode uses browser defaults. Code blocks switch with the same media query.
- Fonts loaded from bunny.net: Fahkwang for headers and table headings, Quantico for body text.
- Card rows use flexbox on mobile and switch to CSS grid at the 768px desktop breakpoint; the gallery is an auto-fit grid that reflows to any width.

## Run it locally

`fetch()` on `file://` is blocked in most browsers, so the header and footer won't load without a server. From the repo root:

```bash
python3 -m http.server
```

Then open `http://localhost:8000`. Any static server works.

## Design decisions

- **No framework, no build step.** Fast to load, zero dependencies, and full control over every line of markup and style.
- **`prefers-color-scheme` instead of a toggle.** The site follows the visitor's system preference automatically, with nothing extra to ship or maintain.
- **Shared partials.** One header and one footer, injected everywhere, so navigation and attribution stay consistent from a single source.

## License & content

© 2026 Manzar Shahaan. All rights reserved. The site's design, text, and images may not be reused without permission — there is no LICENSE file on purpose.

The Yatzy game documented here is separately open-sourced under GPL-3.0 at [manzar-shahaan/yatzy](https://github.com/manzar-shahaan/yatzy).

Spotted a typo? [Open an issue](https://github.com/manzar-shahaan/portfolio/issues).
