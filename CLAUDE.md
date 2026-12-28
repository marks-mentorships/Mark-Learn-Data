# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static site of hand-drawn explainers about data, served by GitHub Pages from the root of `main`
(https://marklearndata.com/). There is no build step, no test suite and no
linter: what is committed is what is served. Pushing to `main` deploys within about a minute.

- `index.html`: the home page, one card per deck or comic.
- `decks/<slug>/`: a slide deck (`index.html` viewer, `slides.js`, `src/`, `images/`).
- `comics/<slug>/`: a comic (`index.html` reader, `src/`, `images/`, `BRIEF.md`).
- `cheatsheets/<slug>/`: a one-page A4 cheat sheet per course (`src/sheet.js`, `sheet.png`); `cheatsheets/BRIEF.md`
  holds the rules, `cheatsheets/kit.js` the layout helpers. After adding or changing a sheet, rebuild its PDF and
  run `node tools/build-cheatsheets-index.mjs`, which writes `cheatsheets/index.html`, one page per sheet
  (`cheatsheets/<slug>/index.html`: the sheet as text) and `cheatsheets/thumbs/`. Then run
  `node tools/build-search.mjs`: the search links to each entry by its place on the page.
- `videos/`: the page with the YouTube videos and their posters. The list is `VIDEOS` in `tools/build-videos.mjs`, which writes the
  page and the `<!-- video -->` blocks in the home page and the comics. The video files are on YouTube, never in this repo.
  A player loads only after a click: `consent.js` promises that nothing is requested from Google before the visitor agrees.
  `videos/src/` draws the YouTube banner and thumbnails (`videos/thumbs/`, helpers in `tools/thumb-kit.js`). They are uploaded to YouTube, no page shows them.
- `pdfs/`: every generated PDF, one per deck, comic or cheat sheet, plus `comic-covers.pdf` (a poster and every comic cover, no tool here
  builds it: replace it when a comic is added). Nothing else writes PDFs anywhere.
- `tools/`: the Node scripts that turn scene scripts into PNGs and PNGs into a PDF.

The analytics stack deck and comic retell The Analytics Setup Guidebook (Holistics) for people
getting into data. The words and drawings must be original: no book text or figures. The book PDF
at the repo root is gitignored and must never be committed.

## Commands

Node 22 is required (`.nvmrc`). Playwright refuses older Node, so run `nvm use` first or call
`~/.nvm/versions/node/v22.*/bin/node` directly.

```sh
cd tools && npm install && cd ..
npx --prefix tools playwright install chromium-headless-shell     # once
node tools/render.mjs decks/analytics-stack/src/07-*.js           # render specific scenes
node tools/render.mjs                                             # every deck and comic scene
node tools/pdf.mjs comics/analytics-stack/images pdfs/the-analytics-stack-comic.pdf
node tools/pdf.mjs decks/analytics-stack/images pdfs/the-analytics-stack-drawn.pdf
python3 -m http.server 8000                                       # preview the site locally
```

Verification is visual: render, open the PNG, and check it for cut-off text, overlaps and wrong
data before committing. rough.js is seeded, so an unchanged scene script renders a byte-identical
PNG. After a refactor, `git status` showing no modified PNGs proves the output did not change.

## How the drawings work

Every image is generated: edit the scene script in `src/`, then re-render. Never edit a PNG by hand.

`tools/render.mjs` opens each scene script in headless Chromium inside one page that holds an SVG
canvas, rough.js and the Architects Daughter font, then screenshots it to the path in its header:

```js
// size: 2000x1125                                  canvas in px
// out: decks/analytics-stack/images/07-x.png       repo-relative; repeat the line for copies
// kit: tools/comic-kit.js                          optional extra helpers, loaded before the script
// Reader gets: <the one thing this image should make clear>
```

The helpers (`rect ell line curve arrow highlight text signature person lines cyl frame`, colours
`INK GREY BLUE VIOLET`, size `W H`), any kit, and the scene script all share one script scope. A
scene that redeclares a helper or kit name fails with "already declared", and so does one that
declares the browser globals `top`, `window`, `document` or `location`.

The style is fixed (the `draw-like-me` skill; full rules in `tools/README.md`):
- ink on white
- lowercase handwriting
- at most one violet `highlight()` swipe, drawn before the ink it sits behind
- at most one `BLUE` accent
- people only through `person()`
- real, consistent data rather than icons
- `signature()` in the bottom-right corner

## Decks

`decks/<slug>/slides.js` sets `window.SLIDES`: one entry per slide with `chapter`, `section`,
`img`, `title`, `source` (the book section label and PDF page), `alt` and `notes`. The viewer in
`index.html` is vanilla JS that reads that array:
- arrow keys move between slides
- `N` shows the notes, `T` the contents
- `#7` in the URL links to slide 7
- printing lays out every slide, one per page

Slides are 2000x1125.

To add a slide:
1. Write `src/NN-slug.js`.
2. Render it.
3. Add its entry to `slides.js` in reading order.

The deck's slide count is also written in `README.md` and on the home page card.

## Comics

A comic is portrait pages (1500x2000), one panel per page. Its pages use `// kit: tools/comic-kit.js`
for speech bubbles (`cBubble`), narration (`cCaption`), name labels (`cLabel`) and chapter openers
(`cChapter`). `comics/<slug>/BRIEF.md` holds the cast, the story arc, the file naming
(`<chapter>-<NN>-<slug>.js`) and the page rules. Read it before you draw or edit a page.

The PDF binds `images/*.png` in file-name order, so `images/` must hold only pages: each PNG and the lossless
WebP copy that `render.mjs` writes beside it (the reader loads the WebP through `srcset`). The `<img>` list
in the comic's `index.html` is written by hand, with alt text taken from each page's
"Reader gets" line. After adding or removing a page, update that list and rebuild the PDF.

A short comic is 12 pages about one choice (which one, and when), with no cast page and no chapters.
`comics/BRIEF.md` holds the rules all short comics share. `data-course` on the `<body>` names the course it links to,
its line goes in `CONCEPTS` in `comics/reader.js`, not in `SERIES`, and its card on `/comics/` shows the first sentence
of the description of its own page.

Both PDFs live in `pdfs/` and are committed through the `.gitignore` exception `!pdfs/*.pdf`. Every
other `*.pdf` stays ignored, so the book PDF at the root can never be committed by accident. Rebuild
a deck's PDF after changing its slides.

## Changes to the site

In this repo, commit straight to `main` and push: no branch, no PR, no screenshot approval. Mark set
this on 2026-12-22 as an exception, for this repo only, to his usual rule that visible changes wait
for an approved PR. Still render and check every changed image before committing. The
`pr-screenshots` branch holds the screenshots of the earlier PRs.
Moving a served folder changes its public URL, and GitHub Pages has no redirects.

## Licence

Drawings, scene scripts, `slides.js`, comic pages and briefs are CC BY 4.0. Code (the tools, the
page HTML, `comic-kit.js`) is MIT. `docs/CONTENT-LICENSE.md` lists which is which: update it when
you add a new kind of content.
