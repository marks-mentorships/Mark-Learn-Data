# Cheat sheet brief

One A4 portrait page per course: what a learner looks up after the course. Every sheet uses the same
layout, `cheatsheets/kit.js`. You write the content; the kit places it. The model to copy is
`cheatsheets/terminal/src/sheet.js`.

## Files

- `cheatsheets/<slug>/src/sheet.js`: the script you write
- `cheatsheets/<slug>/sheet.png`: rendered, never edited by hand
- `pdfs/<slug>-cheatsheet.pdf`: built from the PNG

`<slug>` and the course title come from `tools/courses.config.json`. Keep no other PNG next to
`sheet.png`: the PDF tool binds every PNG in that folder. Do not edit `kit.js`, `tools/`, `comics/`,
`courses/`, the home page or another course's sheet. If the kit cannot do what you need, say so in
your report.

## Render and build

Use Node 22, from the repo root. Never run `render.mjs` with no arguments: it redraws the whole site.

```sh
N=~/.nvm/versions/node/v22.23.2/bin/node
$N tools/render.mjs cheatsheets/<slug>/src/sheet.js
$N tools/pdf.mjs cheatsheets/<slug> pdfs/<slug>-cheatsheet.pdf
```

The PDF command must print `1 pages`. Rebuild the PDF after every new render.

## The layout helper

One call draws the page: title band, numbered boxes, footer with the course link.

```js
// size: 2480x3508
// out: cheatsheets/sql/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the SQL of the course on one page, in course order.
csSheet({title:'SQL',slug:'sql',sub:'one line under the title: the tool version, or where it runs',boxes:[
  {title:'pick rows',items:[
    ['SELECT * FROM bookings LIMIT 5;','look at a few rows'],
    [['SELECT city, COUNT(*)','FROM bookings','GROUP BY city;'],'count the rows in each city'],
  ]},
  // ... 4 to 7 boxes
  {title:'put it together',wide:true,items:[['one long line','what it does']]},
]});
```

The example shows the shape only. Take your own lines from the course.

- An entry is `[code, what it does]`. Code is a string, or an array for several lines. Leading spaces
  are kept.
- Each sheet is also a page of text with copy buttons (`cheatsheets/<slug>/`). When the commands of one entry are not
  run together (one for Mac and one for WSL, look and then delete, two flags to choose from), add `'apart'`:
  `[['brew install tree','sudo apt install tree'],'install a tool: Mac, then WSL','apart']`. The drawing stays the same,
  and on the page each command gets its own box and copy button. A line indented deeper than the first belongs to the
  command above it. On a single line, put two spaces or more between the commands. An entry of keys to press gets
  `'keys'`: no copy button.
- Boxes fill the left column, then the right one. The kit picks the split, numbers the boxes and
  spreads the spare space, so both columns end level. You cannot place a box by hand.
- Only the last box may have `wide:true`. It spans the page: use it for one long line or a worked example.
- `csSheet` calls `csBox` and `csCode`. You do not need to call them.
- Do not add `highlight()` or `signature()`. The title has the one violet swipe, and `signature()` is
  smaller than 9 pt at this page size.

## Limits (measured)

| What | Limit |
| --- | --- |
| Page | 2480 x 3508 px, A4 at 300 dpi |
| Boxes | 4 to 7 |
| Entries on the page | 20 to 35 |
| Code line, normal box | 42 characters |
| Code line, wide box | 91 characters |
| Description | one line, about 50 characters (about 105 in a wide box). It does not wrap |
| Column of 3 boxes | 21 entries with one code line each |
| Column of 3 boxes, above a wide box with 1 entry | 19 entries with one code line each |
| Text size | code and descriptions 40 px, which is 9.6 pt on A4 |

Height, if you use longer code: a column has 2995 px. A box costs 132 px, the gap between boxes 46 px,
an entry 64 px plus 50 px for each code line. For example, 20 entries of 4 code lines in 4 boxes just
fit, but 35 entries fit only if almost all have one code line.

A sheet that breaks a limit prints `JS ERROR` with the reason ("too wide: ...", "right column is 151px
too tall") and saves nothing, so an old PNG may still be there. Shorten the text or cut an entry.
Do not make the text smaller.

## Content rules

- The 20 to 35 most used commands, statements or patterns of the course, in 4 to 7 boxes, in the
  course's order. Read `curriculum.yaml` and the lessons first.
- Every command, flag and code line comes from the course's lessons or exercises, not from memory,
  and is right for the tool version the course uses. You may shorten a long example; the result must still run.
- Descriptions are plain, short English in lower case. Names keep their case (GitHub, Mac, PID).
- Leave out the `$` prompt. Where systems differ, show both, or name the difference in the description.
- For a command that deletes or overwrites, say so.
- No invented results, no secrets, no local paths from your computer, in the sheet or in its script.
- `dbt`, `airflow` and `spark` are private repos: the sheet is public, but never name or link the
  repo's URL. The footer link to the course page is fine.
- Follow any other exclusion in your task text.

## Check before you report

- [ ] The render printed `saved`, not `JS ERROR`.
- [ ] You opened the PNG and also a full-size crop of the densest part: nothing cut off, touching or overlapping.
- [ ] Boxes look even. If entries are far apart, add useful ones; if they are tight, cut some.
- [ ] You searched the course's lessons and exercises for each code line and found it.
- [ ] Title, slug and footer link match `tools/courses.config.json`.
- [ ] The PDF was built after the last render and has 1 page.
- [ ] Only your three files changed. Leave `tools/node_modules` out of any commit.
