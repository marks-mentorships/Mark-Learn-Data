# Comic brief: "the analytics stack, drawn" as a comic

One comic per chapter of the deck in `decks/analytics-stack/`, bound into one PDF.
The format follows a picture-book comic: portrait pages, one panel per page, a big
narration line at the top, stick people talking in speech bubbles, lots of white space,
one beat per page. The drawing style is Mark's own (the `draw-like-me` kit): ink on white,
rough.js, Architects Daughter handwriting, a violet highlighter and one blue accent.

Take the format only. Do not copy any other comic's characters, setting, jokes or wording,
and do not copy text from the book. The comic retells the deck's own content.

## Files

- Page scripts: `comics/analytics-stack/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/analytics-stack/src/2-03-etl-vs-elt.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
- Each script writes `comics/analytics-stack/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/analytics-stack/images/2-03-etl-vs-elt.png
// kit: tools/comic-kit.js
// Reader gets: <one sentence: what the reader understands from this page>
```

- Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
cd /Users/minhpham/projects/Mark-Mentorships-Hub/learn-data
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/analytics-stack/src/2-*.js
```

  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is `comics/analytics-stack/images/0-02-cast.png`).

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper, declare
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`, `window`, `document` or `location`.

## The story world

A small homestay booking app in Hanoi: guests book listings, every booking is a row in the app
database (`bookings`: id, user_id, listing_id, created_at). This is the deck's own running example,
so reuse its data: user 5 books listing 2, row 44, 2020-01-04; the city sheet with the `Hanio` typo
and `12,5`; 100M booking rows with about 10,000 new a day; revenue 1.20M (paid only) vs 1.35M
(paid + pending). If a slide shows data, your page uses the same values.

The cast. All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | Who they are in the story |
| --- | --- | --- |
| linh | founder | Asks business questions: how many bookings, which city, is it growing. Not technical. |
| tuan | engineer | Built the app. Protects the app db; dislikes heavy queries on it. |
| an | analyst | The first data hire and the main character. Learns each idea on the page. |
| hoa | marketing lead | Chapter 4 only. Counts revenue as paid orders. |
| bao | sales lead | Chapter 4 only. Counts revenue as paid + pending orders. |

The arc across chapters: an joins and gets asked simple questions that turn out hard (ch1); an
gathers the data into one warehouse (ch2); an becomes the bottleneck and fixes it with models
(ch3); the company uses the data, argues over a metric, and learns to define it once (ch4).
Keep each chapter able to stand on its own, but let it pick up where the last one ended.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most about 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, table and column names keep their casing). Smallest
   text 38px. Captions 60 to 70px, bubbles 44 to 52px.
6. Real data on screens and papers: draw the rows, numbers and SQL, as the deck does. The data must
   be correct and match the slides.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle).
8. No logos: write a tool name by hand in a rough box. No book text.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is: an opener page (`cChapter`, then a small doodle), 7 to 9 story pages, and a last
    page "what an learned" that recaps the chapter's key ideas in 3 to 5 short lines.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Re-render until clean (usually two passes).

## Build the PDF

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/analytics-stack/images pdfs/the-analytics-stack-comic.pdf
```

It binds every PNG in `comics/analytics-stack/images/` in file-name order. Every generated PDF lives in `pdfs/` and is committed (a `.gitignore` exception) so the site can offer it. After adding or removing a page, also update the `<img>` list in `comics/analytics-stack/index.html`.
