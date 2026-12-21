# Drawings

Every slide image under `decks/<deck>/images/` is rendered from a script in `decks/<deck>/src/`,
in Mark's hand-sketched whiteboard style (the `draw-like-me` skill).

```bash
cd tools && npm install && cd ..
npx --prefix tools playwright install chromium-headless-shell   # once
node tools/render.mjs                                  # render every deck and comic
node tools/render.mjs decks/analytics-stack/src/0*.js  # render a subset
```

## Drawing file format

```js
// size: 2000x1125
// out: decks/analytics-stack/images/01-cover.png     (repo-relative; repeat for copies)
// Reader gets: <one sentence: what the reader should understand at a glance>
...drawing code...
```

An optional `// kit: <repo-relative .js>` line loads shared helpers before the drawing; the comic
pages use `// kit: tools/comic-kit.js`. `node tools/pdf.mjs <png folder> <out.pdf>` binds a folder of
PNGs into one PDF, one image per page.

Helpers in scope (see `render.mjs`): `rect ell line curve arrow highlight text signature person`
from the skill, plus `lines(arr,x,y,size,lh,anchor,color)` for multi-line code/output,
`cyl(x,y,w,h)` for a storage cylinder, and `frame(x,y,w,h,'browser'|'terminal'|'editor',title)`
for window chrome (returns the y where content starts). Colours: `INK`, `GREY`, `BLUE`, `VIOLET`.

## Style rules

- Ink `#111` on white, rough.js, Architects Daughter for every word, lowercase sentence case
  (code, identifiers and file names keep their real casing).
- Slides are 2000x1125 (16:9). The deck shows them at about 1000px wide, so keep text at 38px or
  bigger (code 38-46px). The slide title is handwritten at the top, about 80px.
- Real data, internally consistent: rows, values, table and column names.
- One violet `highlight()` swipe (two at most) behind the thing the reader should see first,
  drawn before the ink. At most one `BLUE` accent arrow or circle. Everything else black/grey.
- No logos: write the tool name by hand in a rough box instead.
- People only via `person()`.
- `signature()` on every image, bottom-right, nothing overlapping it.
