# Comic brief: "python for data, drawn"

A 48-page comic for the course "Python for data" (https://marklearndata.com/courses/#python).
It is one comic in a series. The first one is `comics/analytics-stack/`: same format, same cast, same company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the top,
stick people talking in speech bubbles, lots of white space, one beat per page. The drawing style is Mark's
own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter handwriting, a violet highlighter
and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The Python code was run with the
versions the course installs (Python 3.13, pandas 3.1.2, DuckDB 2.0.1, requests 2.34.2, pytest 9.2.0), on the
course's data. Copy code, numbers and output exactly. Do not add numbers, code, output or product claims that
are not here.

## Files

- Page scripts: `comics/python/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/python/src/2-04-comprehension.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/python/images/<same name>.png`. The PDF binds the PNGs in file-name order,
  so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/python/images/2-04-comprehension.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence of the page list>
```

- Work in the worktree you were given, never in the main `learn-data` checkout. Render only your own files,
  from the root of the worktree, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/python/src/2-*.js
```

  If `tools/node_modules` is missing, run this once:
  `(cd tools && PATH=~/.nvm/versions/node/v22.23.2/bin:$PATH npm ci)`.

  Never run `tools/render.mjs` with no arguments: that re-renders every deck and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output.
- `person(x, gy, {s, pose, mood, look})`: pose `rest`, `wave`, `think` or `point` (with `to:[x,y]`),
  mood `happy`, `neutral` or `unsure`, look `-1`, `0` or `1`.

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
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`, `window`,
`document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a lot of code,
   `s` 0.5 to 0.58 and `gy` about 1860 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, table and column names, city names, error messages and anything
   a program prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to 52px,
   code 38 to 46px.
6. Real data on screens and papers: draw the rows, numbers and code of this brief. They must be correct.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter openers
   already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages, and a
    last page "what an learned" that recaps the chapter's key ideas in 5 short lines.

Extra rules for this comic, because many pages show code:

11. **Code lines are final.** Keep the line breaks and the four-space indents of this brief. No code line is
    longer than 60 characters, so at 38 to 40px it fits a frame 1300px wide. Do not re-wrap code. `...` alone
    on a line, or at the start of a path, marks a part left out on purpose: draw the three dots.
12. **Indents.** `text()` and `lines()` keep every space, also the ones in `"  HANIO "`, but a space is narrow in this
    font. If a four-space indent looks too small, draw the line with its own `text()` call and move x instead.
13. **Tables.** The handwriting font is not monospaced, so nothing lines up by spaces. Draw table output with
    one `text()` per cell at a fixed x, a header row and one thin line under it. Leave out pandas' index
    column unless the page says to draw it.
14. **Straight quotes in code** (`"` and `'`). In bubbles and captions `\u2019` is fine. Escape quotes and
    backslashes in JS strings, then compare the PNG with this brief character by character.
15. **Error marks.** The `^^^^^` under a wrong word is drawn as a short underline, placed under that word by eye.
    Ticks and crosses are drawn with `line` or `curve`, never typed.
16. **Default layout of a story page:** caption from y 150; code, table or diagram from about y 320 to 1080;
    bubbles from about 1130 to 1330; people below. Code goes in an `'editor'` frame, output in a small
    `'terminal'` frame or on a paper under it. Change this when a page needs something else.
17. Input the person types starts with `$ `. Output has no `$`.
18. Never write "he" or "she" for an. Write "an". Names are lowercase in captions and bubbles, but
    not inside code or data.
19. Do not name or draw any company, tool or link that is not in this brief.

## Story

**The company.** A small homestay booking app in Hanoi. Guests book listings, and every booking is a row.

**When.** an can already use a terminal and git, and answers questions with SQL. The questions are not the
problem any more. The problem is everything around the SQL: each morning an downloads an export, fixes
`Hanio`, takes the commas out of the amounts, runs the query, pastes the answer in a sheet, and does it
all again the next day. SQL asks a table. Something else has to fetch, clean and repeat. That is Python.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. On almost every page. Learns each idea. |
| tuan | engineer | Built the app and guards its database. The calm guide. Short, dry sentences. Gives an an API in chapter 4. |
| linh | founder | Asks the business question: which city earns the most? Not technical. |
| hoa | marketing lead | Wants to know what guests write in their reviews (2-08) and sells from a price list (2-05). |
| bao | sales lead | Works with statuses, cancelled bookings and the refund rule (1-09, 1-10, 3-04, 4-06). |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. **first lines** (course stages 0 to 2). an sets up Python, runs a first script, reads a first error, and works
   with one booking: its numbers, its messy city, its line in a report. Then a few bookings, and a loop.
   Ends: a loop gives a correct total for four bookings.
2. **functions and files** (stages 3 and 4). The code is copied around, so an puts it in functions, and then
   opens the real files: a log, a CSV file, a JSON file. Real files have bad rows. Ends: a script that keeps the
   good rows, counts the bad ones, and refuses a broken file.
3. **whole tables** (stages 5 and 6). Row by row is slow to write. an moves to pandas, joins, groups, cleans, and
   answers linh's question. Then SQL comes back, inside Python, and the result is kept in files.
   Ends: a load that can run twice.
4. **it runs without an** (stages 7 and 8). No more downloads by hand. tuan gives an an API. an collects every page,
   retries, writes tests, and builds a script that is safe to run at night. Ends: the nightly load.

**Epilogue.** The next morning linh has the number before an sits down.

## Sample data

Everything is course data, already checked. The comic uses only these datasets.

**This is not the pilot's data.** The pilot has row 44, dates in 2020 and the status `paid`. This comic has
listing ids like `L12`, dates in 2026, and the statuses `confirmed`, `pending` and `cancelled`. "Revenue" here
is the amount of confirmed bookings. The typo `Hanio` is the only thing that comes back from the pilot.
Never mix the two. All money is in VND, whole numbers only.

### The files

| File | What it holds |
| --- | --- |
| `data/bookings.csv` | 600 bookings, check-in from January to June 2026 |
| `data/bookings_raw.csv` | the same bookings, damaged: 620 rows |
| `data/listings.csv` | 24 listings, in Hanoi, Hoi An, Da Nang, Hue and Sa Pa |
| `data/reviews.json` | 90 guest reviews |
| `data/app.log` | 200 lines from the app |

an works in the practice folder `learn_python`. tuan hands it over on 1-02.

### Bookings used on pages (from `data/bookings.csv`; the city comes from the listing)

| booking_id | listing_id | city | check_in | nights | status | amount_vnd |
| --- | --- | --- | --- | --- | --- | --- |
| B0001 | L12 | Hoi An | 2026-01-18 | 3 | confirmed | 4950000 |
| B0002 | L10 | Sa Pa | 2026-03-01 | 10 | confirmed | 17700000 |
| B0003 | L15 | Sa Pa | 2026-02-11 | 3 | confirmed | 2760000 |
| B0004 | L22 | Hoi An | 2026-06-24 | 2 | confirmed | 1880000 |
| B0005 | L21 | Hanoi | 2026-03-04 | 1 | confirmed | 1230000 |
| B0006 | L09 | Hue | 2026-06-26 | 10 | confirmed | 9900000 |
| B0007 | L11 | Hanoi | 2026-01-15 | 5 | pending | 4150000 |
| B0008 | L11 | Hanoi | (not shown) | 2 | cancelled | 1660000 |
| B0009 | L11 | Hanoi | (not shown) | 2 | confirmed | 1660000 |

B0001 is the booking of chapters 1 and 2: listing L12, `River House 12`, Hoi An, 1,650,000 VND a night.

### Numbers that come back

| Number | What it is | Pages |
| --- | --- | --- |
| 600 | all bookings | 3-02, 3-05, 3-09, 4-04 |
| 620, 600, 585, 577 | rows of the raw file: all, without repeats, with nights, with a date | 3-07 |
| 605 good, 15 bad | the raw file when only `nights` is checked, repeats still in | 2-09 |
| 453 / 61 / 86 | confirmed / pending / cancelled | 3-07 |
| 1,427,240,000 | revenue: confirmed bookings only | 1-07 |
| 99 | March 2026, **all** statuses | 4-10 |
| 78 | March 2026, **confirmed** only, worth 249,470,000 VND | 3-10, 4-08, 5-01 |

605 (2-09) and 577 (3-07) are both right: they check different things. 99 and 78 are both right too. Every page
that shows one of them says which one it is.

### Revenue per city (confirmed bookings)

| city | stays | revenue_vnd |
| --- | --- | --- |
| Da Nang | 114 | 367880000 |
| Hoi An | 82 | 324400000 |
| Hanoi | 97 | 274400000 |
| Hue | 93 | 238880000 |
| Sa Pa | 67 | 221680000 |

### In the course, but not on a page

Do not add these: string slices, `len` of text, `copy()`, `range`, `break` and `continue`, sets and dictionary
comprehensions, `pathlib`, writing files, `csv.DictWriter`, `check_out` dates, `sort_values` with ties,
`.fetchone()`, memory databases, SQL injection, `curl`, response headers, `tmp_path`, `uv tree`, `--help`,
and the course's own keys (`v`, `h`, `n`).

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Caption" is the narration: keep the meaning, small changes
to fit are fine. Bubble lines are final. "Accent" says where the one violet swipe and the optional blue mark go.
The people and the bubbles are listed from left to right.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about python: a few lines of code take a messy booking and give back a clean one.
- **Caption:** no `cCaption`. Title by hand, about 120px, two lines: "python for data," and "drawn". Under it in grey, 56px: "a comic in four chapters".
- **People:** an (label "an"), lower right, pose `point` at the editor, mood happy.
- **Draw:** in the middle an editor frame titled `clean.py` with the code below. On the left a crumpled paper with `"  HANIO "`, an arrow into the frame; on the right a neat paper with `Hanoi`, an arrow out of the frame. If that is too wide, put the papers above and below the frame.

```python
city = "  HANIO "
city = city.strip().title()
city = city.replace("Hanio", "Hanoi")
print(city)
```

- **Accent:** violet behind the word `Hanoi` on the neat paper. Blue: the arrow out of the frame.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. the same question, every single morning."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: the name, the role in grey, and one grey line (38px): an / analyst / "knows SQL"; tuan / engineer / "built the app"; linh / founder / "asks questions"; hoa / marketing lead / "reads reviews"; bao / sales lead / "knows statuses".
- **Draw:** below the row, a contents box with four lines: "1  first lines", "2  functions and files", "3  whole tables", "4  it runs without an".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "i can ask a table anything. first i have to clean it."
  - linh: "so, which city earns the most today?"

### Chapter 1: first lines (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about writing a first script and working with one booking, then a few.
- **Caption:** `cChapter('chapter 1', 'first lines', 'an writes a script for one booking, then for a few')`.
- **People:** none.
- **Draw:** a doodle: one small paper slip `B0001` on the left, an arrow, and a small stack of four slips on the right. Under the arrow an editor frame with one line: `print("Hello, data")`.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `1-02-why-python.js`

- **Reader gets:** SQL answers questions about a table, and Python does the work around it: fetch, clean, run, repeat.
- **Caption:** "every morning an does the same five things by hand. SQL only does one of them."
- **People:** an (left, `think`, unsure), tuan (right, neutral).
- **Draw:** a ring of five rough boxes with arrows between them, going round: "1 get the export", "2 fix the typos", "3 take out the commas", "4 run the SQL", "5 send the answer". Box 4 is labelled "SQL". The other four share the label "by hand, by an". In the middle of the ring: "again tomorrow".
- **Accent:** violet behind "again tomorrow". Blue: the arrow from box 5 back to box 1.
- **Bubbles:**
  - an: "the question takes one minute. the rest takes the morning."
  - tuan: "take this practice folder. let python do the rest."

#### `1-03-virtual-environment.js`

- **Reader gets:** a virtual environment is a folder with one project's own Python and packages, and activating it makes this tab use them.
- **Caption:** "one computer can hold many pythons. each project gets its own."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a terminal, titled `learn_python`:

```text
$ uv sync
$ source .venv/bin/activate
(python-learn) $ which python
.../learn_python/.venv/bin/python
(python-learn) $ python --version
Python 3.13.15
```

  Do not draw what `uv sync` prints; put a small grey note beside it: "installs the packages into .venv". Below the terminal, a box drawn like a toolbox, labelled `.venv`, holding five tags: `python 3.13`, `pandas`, `duckdb`, `requests`, `pytest`. Outside it, a plain grey box: "another python on this computer, with none of these".
- **Accent:** violet behind `(python-learn)` on the third line. No blue.
- **Bubbles:**
  - an: "the prompt changed. am i inside?"
  - tuan: "yes. this tab now uses this project’s python."

#### `1-04-read-the-error.js`

- **Reader gets:** Python runs a file from top to bottom, stops at the first line that fails, and the last line of the error says why.
- **Caption:** "an runs a first script. it stops on line 3. the last line says why."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** an editor frame `price.py` with line numbers 1 to 3 in grey:

```python
price = 1_650_000
print("Price:", price)
print("Three nights:", prise * 3)
```

  Below it a terminal:

```text
$ python price.py
Price: 1650000
Traceback (most recent call last):
  File ".../price.py", line 3, in <module>
    print("Three nights:", prise * 3)
NameError: name 'prise' is not defined.
Did you mean: 'price'?
```

  (The real message is one line; the break before "Did" is ours.) Underline `prise` in the terminal. On the side two grey labels with lines: at the last line "1 read this first", at the `File` line "2 then find the line".
- **Accent:** violet behind the `NameError` text. Blue: the underline under `prise`.
- **Bubbles:**
  - an: "that is a lot of angry words."
  - tuan: "start at the bottom. it even found your typo."

#### `1-05-numbers.js`

- **Reader gets:** a variable is a name for a value, whole numbers and decimals are different types, and money is kept in whole numbers.
- **Caption:** "a name on the left, a value on the right. now python can do the sums."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a sheet with two columns, the code on the left and what it prints on the right:

```python
price = 1_650_000
nights = 3
print(price * nights)
print(17 // 7, 17 % 7)
print(6 / 2)
print(0.1 + 0.2)
```

```text
4950000
2 3
3.0
0.30000000000000004
```

  The first two lines print nothing. Grey notes at the outputs: at `4950000` "int: a whole number"; at `2 3` "17 nights = 2 weeks and 3 nights"; at `3.0` "/ always gives a decimal: a float"; at the last line "floats are close, not exact".
- **Accent:** violet behind `0.30000000000000004`. No blue.
- **Bubbles:**
  - an: "why is that not 0.3?"
  - tuan: "decimals are stored almost right. keep money in whole numbers."

#### `1-06-clean-text.js`

- **Reader gets:** string methods clean text one step at a time, and each one gives back a new text.
- **Caption:** "the old typo is back, with spaces and capitals. three small steps fix it."
- **People:** an (`wave`, happy).
- **Draw:** a chain of four paper slips joined by three arrows, top to bottom or left to right: `"  HANIO "` then `.strip()` then `"HANIO"` then `.title()` then `"Hanio"` then `.replace("Hanio", "Hanoi")` then `"Hanoi"`. Show the spaces in the first slip as small empty cells. Under the chain, a small editor:

```python
raw = "  HANIO "
print(raw == "Hanoi")
city = raw.strip().title().replace("Hanio", "Hanoi")
print(city == "Hanoi")
```

```text
False
True
```

  Grey note at `city =`: "store the result. raw does not change".
- **Accent:** violet behind the last slip, `"Hanoi"`. No blue.
- **Bubbles:**
  - an: "i used to fix this by hand. every morning."

#### `1-07-f-strings.js`

- **Reader gets:** an f-string puts values into a sentence, and the part after the colon sets how a number looks.
- **Caption:** "linh does not want a number. she wants a line she can read."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** an editor with the code, and under it one long paper strip with the two printed lines, large:

```python
city = "Hoi An"
nights = 3
amount = 4_950_000
print(f"{city}: {nights} nights, {amount:,} VND")

city_vnd = 324_400_000
total_vnd = 1_427_240_000
print(f"{city} earns {city_vnd / total_vnd:.1%}")
```

```text
Hoi An: 3 nights, 4,950,000 VND
Hoi An earns 22.7%
```

  Grey labels: at the `f` "fill in the braces"; at `:,` "commas"; at `:.1%` "percent, one decimal". Grey note under the strip: "share of all confirmed revenue".
- **Accent:** violet behind `4,950,000 VND` on the strip. Blue: one arrow from `{amount:,}` to it.
- **Bubbles:**
  - linh: "now i can read it without counting zeros."
  - an: "the f before the quotes does that."

#### `1-08-lists-and-dicts.js`

- **Reader gets:** a table in Python is a list of dictionaries: one dictionary per row, with the column names as keys.
- **Caption:** "one booking is a dictionary. many bookings are a list of them."
- **People:** an (left, `think`, neutral), tuan (right, happy).
- **Draw:** at the top a small table with the columns `booking_id`, `city`, `nights` and three rows: `B0001 Hoi An 3`, `B0002 Sa Pa 10`, `B0005 Hanoi 1`. Below it, over the full width, the same rows as code:

```python
bookings = [
    {"booking_id": "B0001", "city": "Hoi An", "nights": 3},
    {"booking_id": "B0002", "city": "Sa Pa", "nights": 10},
    {"booking_id": "B0005", "city": "Hanoi", "nights": 1},
]
print(bookings[1]["nights"])
print(bookings[1].get("note", "none"))
```

```text
10
none
```

  Grey labels: `[1]` "the second row: counting starts at 0"; `["nights"]` "the column"; `.get` "a default when the key is missing".
- **Accent:** violet behind the `10` in the table. Blue: an arrow from that cell to `"nights": 10`.
- **Bubbles:**
  - an: "so row first, then column."
  - tuan: "yes. files and APIs give you this shape too."

#### `1-09-if-elif-else.js`

- **Reader gets:** Python checks the conditions from top to bottom, takes the first true one, and the indented lines belong to it.
- **Caption:** "bao has names for stays: short, standard, long. an writes the rule down once."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** an editor on the left half:

```python
nights = 3

if nights < 1:
    label = "invalid"
elif nights <= 2:
    label = "short"
elif nights <= 6:
    label = "standard"
else:
    label = "long"
print(nights, label)
```

```text
3 standard
```

  On the right a ladder of four gates in the same order. A slip "3 nights" falls past the first two gates (hand-drawn crosses: "no", "no"), goes in at the third ("yes"), and never reaches the fourth, which is `GREY`. Mark the four spaces of one indent with a small bracket: "4 spaces: inside the if".
- **Accent:** violet behind `label = "standard"`. Blue: the slip's path.
- **Bubbles:**
  - bao: "three nights? standard."
  - an: "it stops at the first yes. so the order matters."

#### `1-10-loop-total.js`

- **Reader gets:** a loop runs the same lines for every row, and a total that starts at 0 before the loop adds up only the rows you want.
- **Caption:** "four bookings, one total. only confirmed ones count."
- **People:** an (left, happy), bao (right, neutral).
- **Draw:** at the top an editor:

```python
total = 0
for booking in bookings:
    if booking["status"] == "confirmed":
        total = total + booking["amount_vnd"]
print(total)
```

```text
2890000
```

  Below it a table with one row per turn of the loop and the total after it:

| booking_id | status | amount_vnd | total after |
| --- | --- | --- | --- |
| B0005 | confirmed | 1230000 | 1230000 |
| B0007 | pending | 4150000 | 1230000 |
| B0008 | cancelled | 1660000 | 1230000 |
| B0009 | confirmed | 1660000 | 2890000 |

  Draw the pending and the cancelled row in `GREY`. Grey note at `total = 0`: "before the loop, not inside it".
- **Accent:** violet behind the last `2890000` in the table. No blue.
- **Bubbles:**
  - an: "it is SUM with a WHERE. i just see every step."
  - bao: "the pending one may still pay."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px.
- **People:** an (left, happy), with room for the bubble above.
- **Draw:** five lines, 48px, each with a rough bullet: "each project has its own python, in .venv"; "read an error from the last line up"; "money is a whole number, text needs cleaning first"; "a table is a list of dictionaries"; "a loop does the same work for every row".
- **Accent:** violet behind "from the last line up". No blue.
- **Bubbles:**
  - an (`think:true`): "four rows work. but the file has 600."

### Chapter 2: functions and files (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about naming pieces of work and using them on real files.
- **Caption:** `cChapter('chapter 2', 'functions and files', 'an stops copying code, and opens the real files')`.
- **People:** none.
- **Draw:** a doodle: three papers on the left labelled `app.log`, `bookings.csv`, `reviews.json`, arrows into one rough box labelled `def`, and one arrow out to a neat stack of slips.
- **Accent:** no extra violet. The arrow out may be blue.
- **Bubbles:** none.

#### `2-02-functions.js`

- **Reader gets:** a function is one name for a piece of work: values go in, a result comes out, and you write it only once.
- **Caption:** "an has copied the same sum into five scripts. time to give it a name."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** an editor:

```python
def stay_cost(price, nights, cleaning_fee=150_000):
    """Price of one stay in VND."""
    return price * nights + cleaning_fee


print(stay_cost(1_650_000, 3))
print(stay_cost(1_650_000, 3, cleaning_fee=0))
```

```text
5100000
4950000
```

  Below it a machine: a box labelled `stay_cost`, two arrows in (`price 1_650_000`, `nights 3`), one dashed arrow in (`cleaning_fee`, "150_000 if you say nothing"), one arrow out ("return").
- **Accent:** violet behind the word `return`. Blue: the arrow out of the machine.
- **Bubbles:**
  - an: "the fee changes? i fix one line, not five."
  - tuan: "and nothing runs until you call it."

#### `2-03-return-or-print.js`

- **Reader gets:** print only shows a value on the screen, while return hands it back so the next line can use it.
- **Caption:** "both show the price. only one of them gives it to you."
- **People:** an (left, `think`, unsure), tuan (right, neutral).
- **Draw:** two halves side by side, each about 660px wide. Half 1, headed "print":

```python
def show_cost(price, nights):
    print(price * nights)

result = show_cost(1_650_000, 3)
print(result)
```

```text
4950000
None
```

  Half 2, headed "return":

```python
def get_cost(price, nights):
    return price * nights

result = get_cost(1_650_000, 3)
print(result)
```

```text
4950000
```

  Under half 1 an empty open hand or empty box labelled `result: None`; under half 2 the same box holding `4950000`. Grey note: "None means no value, like NULL in SQL".
- **Accent:** violet behind `None`. No blue.
- **Bubbles:**
  - an: "i saw the number. where did it go?"
  - tuan: "to the screen. you never got it back."

#### `2-04-comprehension.js`

- **Reader gets:** a list comprehension is SELECT, FROM and WHERE in one line of Python.
- **Caption:** "an looks at one line of python and sees an old friend."
- **People:** an (`wave`, happy).
- **Draw:** the line below, large (46px or more), over the width of the page:

```python
[b["booking_id"] for b in bookings if b["nights"] > 3]
```

  Underline its three parts. From each part a line goes down to its SQL: `b["booking_id"]` to `SELECT booking_id`, `for b in bookings` to `FROM bookings`, `if b["nights"] > 3` to `WHERE nights > 3`. Below, a table `bookings` with four rows (`booking_id`, `nights`): `B0001 3`, `B0002 10`, `B0005 1`, `B0006 10`, and the result on a paper:

```text
['B0002', 'B0006']
```

- **Accent:** violet behind the result. No blue.
- **Bubbles:**
  - an: "it is just SELECT, FROM, WHERE. in a different order."

#### `2-05-sorting.js`

- **Reader gets:** sorted needs a key that says what to sort by, and a second value in the key decides ties.
- **Caption:** "hoa wants the three most expensive listings. two of them tie for third place."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** an editor:

```python
ranked = sorted(
    listings,
    key=lambda row: (-row["price_vnd"], row["name"]),
)
for row in ranked[:3]:
    print(row["name"], row["price_vnd"])
```

  Below it a podium or a list with four rows, the fourth in `GREY` under a line ("not in the first three"):

| name | price_vnd |
| --- | --- |
| Sunrise House 8 | 1820000 |
| Bamboo House 10 | 1770000 |
| Bamboo House 2 | 1650000 |
| River House 12 | 1650000 |

  Labels at the key: `-row["price_vnd"]` "highest first"; `row["name"]` "same price? A to Z". Grey note: "lambda: a small function without a name".
- **Accent:** violet behind the row `Bamboo House 2`. Blue: a bracket that joins the two rows with 1650000.
- **Bubbles:**
  - hoa: "why bamboo and not river?"
  - an: "same price, so the name decides. every time."

#### `2-06-import-and-main.js`

- **Reader gets:** any Python file can lend its functions to another file, and the main guard keeps its own run code from running then.
- **Caption:** "a file of functions can be used by another file."
- **People:** an (left, neutral), tuan (right, happy).
- **Draw:** two editor frames. The top one, `price_tools.py`, only shows two lines, each followed by `...`:

```python
def format_vnd(amount_vnd):
    ...
def to_usd(amount_vnd, rate=25_400):
    ...
```

  The bottom one, `price_report.py`:

```python
from price_tools import format_vnd, to_usd


def price_line(booking_id, amount_vnd):
    vnd, usd = format_vnd(amount_vnd), to_usd(amount_vnd)
    return f"{booking_id}: {vnd} ({usd} USD)"


if __name__ == "__main__":
    print(price_line("B0001", 4_950_000))
```

```text
$ python price_report.py
B0001: 4,950,000 VND (194.88 USD)
```

  An arrow from the top file to the `import` line. Beside the last two lines of code a grey bracket: "only when you start this file. not when another file imports it".
- **Accent:** violet behind `if __name__ == "__main__":`. Blue: the import arrow.
- **Bubbles:**
  - an: "so the test can import it, and nothing prints?"
  - tuan: "right. functions outside the guard, action inside."

#### `2-07-read-a-log.js`

- **Reader gets:** open a file with "with", read it one line at a time, and it closes itself.
- **Caption:** "tuan asks how often a payment failed. the answer is in 200 lines of log."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a long paper strip `app.log` with three lines:

```text
2026-01-05 08:06:17 INFO booking saved booking=B0020
2026-01-05 10:19:37 ERROR payment timeout booking=B0578
2026-01-05 13:37:30 ERROR payment timeout booking=B0410
```

  with `...` between line 1 and line 2 and after line 3. Under it an editor:

```python
counts = {}
with open("data/app.log", encoding="utf-8") as f:
    for line in f:
        level = line.split()[2]
        counts[level] = counts.get(level, 0) + 1
print(counts)
```

```text
{'INFO': 171, 'WARNING': 21, 'ERROR': 8}
```

  Grey labels: `split()[2]` "the third word"; `with` "closes the file at the end".
- **Accent:** violet behind `'ERROR': 8`. No blue.
- **Bubbles:**
  - tuan: "how many payments timed out?"
  - an: "eight. i did not read a single line myself."

#### `2-08-csv-and-json.js`

- **Reader gets:** a CSV file holds only text, so numbers must be converted, while JSON keeps numbers and can nest one thing inside another.
- **Caption:** "two files, two shapes. one of them lies about numbers."
- **People:** an (left, unsure), hoa (right, happy).
- **Draw:** two bands, one above the other, because the code lines need the full width. Top band, headed `bookings.csv`: a paper with `booking_id,...,nights,...` and `B0001,...,3,...`, and beside it:

```python
print(row["nights"] * 2)
print(int(row["nights"]) * 2)
```

```text
33
6
```

  Grey note: `'3'` "is text". Bottom band, headed `reviews.json`: a paper with one review:

```text
{
  "review_id": 1,
  "booking_id": "B0518",
  "rating": 5,
  "guest": {
    "name": "Emma Clark",
    "country": "Australia"
  },
  "tags": ["slow wifi", "friendly host"]
}
```

  and under it:

```python
print(review["guest"]["country"], review["rating"])
```

```text
Australia 5
```

  Grey note: `5` "is a number".
- **Accent:** violet behind `33`. Blue: an arrow from `["guest"]["country"]` to `"Australia"`.
- **Bubbles:**
  - an: "three nights times two is 33?"
  - hoa: "emma liked us. she did not like the wifi."

#### `2-09-good-rows-bad-rows.js`

- **Reader gets:** catch only the error you expect, keep the bad rows in their own list, and show how many there are.
- **Caption:** "the raw file has 620 rows. some have no nights. an does not hide them."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** an editor:

```python
good, bad = [], []
for row in rows:
    try:
        nights = int(row["nights"])
    except ValueError:
        bad.append(row)
    else:
        good.append({**row, "nights": nights})
print("good:", len(good), "bad:", len(bad))
```

```text
good: 605 bad: 15
```

  Below, rows fall into a sieve marked `int(...)`: a big tray "good 605" and a small tray "bad 15". On top of the bad tray one slip: `B0288   nights: (empty)`. Grey note: "this checks only the nights".
- **Accent:** violet behind `bad: 15`. No blue.
- **Bubbles:**
  - an: "fifteen rows have no nights. now i know which ones."
  - tuan: "good. rows that vanish quietly are the worst bug."

#### `2-10-refuse-a-bad-file.js`

- **Reader gets:** when a whole file is wrong, raise an error with a clear message and stop, instead of making wrong numbers.
- **Caption:** "one morning a column is missing. a bad row can wait in a tray. a bad file cannot."
- **People:** an (`point` at the message, neutral), tuan (right, happy).
- **Draw:** at the top a paper `broken.csv` with the header `booking_id,check_in,nights` and an empty dotted column at the end: "amount_vnd?". Then an editor:

```python
missing = [c for c in required if c not in columns]
if missing:
    names = ", ".join(missing)
    raise ValueError(f"missing columns: {names}")
```

```text
ValueError: missing columns: amount_vnd
```

  Grey notes: `required` "the columns this script needs"; `columns` "the columns in the file". A hand-drawn stop bar across the arrow that goes from the file to a box "report".
- **Accent:** violet behind `missing columns: amount_vnd`. Blue: the stop bar.
- **Bubbles:**
  - an: "no amounts, no report. it tells me why."
  - tuan: "a script that stops beats a wrong number."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** small grey "chapter 2", then "what an learned" at about 90px.
- **People:** an (left, happy), with room for the bubble above.
- **Draw:** five lines, 48px, each with a rough bullet: "a function: write it once, call it by name"; "return gives a value back, print only shows it"; "CSV is all text, JSON knows numbers"; "catch the error you expect, count the bad rows"; "wrong file? raise an error and stop".
- **Accent:** violet behind "count the bad rows". No blue.
- **Bubbles:**
  - an (`think:true`): "i still write a loop for every question."

### Chapter 3: whole tables (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about working on a whole table at once, with pandas and with SQL.
- **Caption:** `cChapter('chapter 3', 'whole tables', 'an answers linh with pandas, and meets SQL again')`.
- **People:** none.
- **Draw:** a doodle: on the left a row of single slips with a loop arrow around them, in `GREY`; on the right one big table grid, held as one piece, with two boxes under it: "pandas" and "duckdb".
- **Accent:** no extra violet. One blue arrow from the slips to the table.
- **Bubbles:** none.

#### `3-02-dataframe.js`

- **Reader gets:** a DataFrame is a whole table in one variable, and one line of math works on every row.
- **Caption:** "600 bookings in one variable. and no loop."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** an editor:

```python
import pandas as pd

bookings = pd.read_csv(
    "data/bookings.csv", parse_dates=["check_in"]
)
print(bookings.shape)
bookings["price_per_night"] = (
    bookings["amount_vnd"] / bookings["nights"]
)
```

```text
(600, 8)
```

  Below it the table, first four rows, the last column drawn as newly added:

| booking_id | check_in | nights | amount_vnd | price_per_night |
| --- | --- | --- | --- | --- |
| B0001 | 2026-01-18 | 3 | 4950000 | 1650000.0 |
| B0002 | 2026-03-01 | 10 | 17700000 | 1770000.0 |
| B0003 | 2026-02-11 | 3 | 2760000 | 920000.0 |
| B0004 | 2026-06-24 | 2 | 1880000 | 940000.0 |

  Grey labels: `(600, 8)` "rows, columns"; under the table "... 596 more rows".
- **Accent:** violet behind the `price_per_night` column. No blue.
- **Bubbles:**
  - an: "one line, and every row has a price per night."
  - tuan: "you talk to the column now, not to the row."

#### `3-03-filter.js`

- **Reader gets:** a condition gives True or False for every row, and putting it in brackets keeps the True rows.
- **Caption:** "a question about a column gives a yes or a no for every row."
- **People:** an (left, happy).
- **Draw:** three things side by side. Left, six rows with their index in grey: `0 B0001 3`, `1 B0002 10`, `2 B0003 3`, `3 B0004 2`, `4 B0005 1`, `5 B0006 10` (index, `booking_id`, `nights`). Middle, headed `nights >= 10`: `False`, `True`, `False`, `False`, `False`, `True`. Right, the two rows that stay, with their old index: `1 B0002 10`, `5 B0006 10`. Below, the filter on the whole table:

```python
big = bookings[
    (bookings["status"] == "confirmed")
    & (bookings["nights"] >= 10)
]
print(len(big))
```

```text
12
```

  Grey labels: the brackets "WHERE"; `&` "and. each condition needs its own parentheses".
- **Accent:** violet behind the two `True` cells (one swipe may cover only one of them: choose the first). Blue: one arrow from a `True` row to the right-hand table.
- **Bubbles:**
  - an: "yes stays, no goes. it is WHERE again."

#### `3-04-change-with-loc.js`

- **Reader gets:** picking rows first and then changing them only changes a copy, while .loc changes the real table.
- **Caption:** "bao says cancelled bookings are worth 0. an's first try changes nothing."
- **People:** bao (left, neutral), an (right, unsure).
- **Draw:** two rows of the page. Top, with a hand-drawn cross:

```python
cancelled = bookings["status"] == "cancelled"
bookings[cancelled]["amount_vnd"] = 0
print(bookings["amount_vnd"].sum())
```

```text
ChainedAssignmentError: A value is being set on a copy ...
1911200000
```

  and a doodle: a table, a loose copy of a few rows beside it with a `0` on it, dropping into a bin. Grey note: "a warning. the script goes on". Bottom, with a hand-drawn tick:

```python
bookings.loc[cancelled, "amount_vnd"] = 0
print(bookings["amount_vnd"].sum())
```

```text
1619590000
```

  Grey labels under `.loc[...]`: "which rows", "which column".
- **Accent:** violet behind `bookings.loc[cancelled, "amount_vnd"] = 0`. No blue.
- **Bubbles:**
  - bao: "the total did not move."
  - an: "i changed a copy. rows and column belong in one step."

#### `3-05-join-with-a-guard.js`

- **Reader gets:** merge is JOIN, and validate stops the script when a repeated key would multiply your rows.
- **Caption:** "a booking knows its listing, not its city. so an joins the two tables."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** two small tables with an arrow each into a third one. Left: `B0001 L12`, `B0002 L10`, `B0003 L15`. Right: `L12 Hoi An`, `L10 Sa Pa`, `L15 Sa Pa`. Result: `B0001 L12 Hoi An`, `B0002 L10 Sa Pa`, `B0003 L15 Sa Pa`. Then the code:

```python
joined = bookings.merge(
    listings, on="listing_id", how="left",
    validate="many_to_one",
)
print(len(bookings), len(joined))
```

```text
600 600
```

  Beside it a small warning box: "if L12 is in listings twice:" then "without validate: 623 rows, no error" and "with validate: MergeError, and it stops".
- **Accent:** violet behind `validate="many_to_one",`. Blue: a circle around `623 rows`.
- **Bubbles:**
  - an: "623? we only have 600 bookings."
  - tuan: "one repeated listing. revenue grows and nobody notices."

#### `3-06-revenue-per-city.js`

- **Reader gets:** groupby puts rows with the same value together, and agg makes one result row per group.
- **Caption:** "now an can answer linh. all confirmed bookings, one row per city."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** an editor:

```python
confirmed = joined[joined["status"] == "confirmed"]
totals = confirmed.groupby("city", as_index=False).agg(
    stays=("booking_id", "count"),
    revenue_vnd=("amount_vnd", "sum"),
)
totals = totals.sort_values("revenue_vnd", ascending=False)
```

  Below it, large, the table "Revenue per city" from the Sample data section, all five rows: `city`, `stays`, `revenue_vnd`. Grey note at `revenue_vnd=(...)`: "SUM(amount_vnd) AS revenue_vnd".
- **Accent:** violet behind the `Da Nang` row. No blue.
- **Bubbles:**
  - linh: "so da nang, not hanoi?"
  - an: "da nang. and i can show you every step."

#### `3-07-clean-the-raw-file.js`

- **Reader gets:** clean a raw table one problem at a time, and count the rows after each step so you know where every row went.
- **Caption:** "the raw file has every problem at once. an fixes one, counts, and goes on."
- **People:** an (left, happy), linh (right, neutral).
- **Draw:** in the upper half a funnel with four levels and their row counts. Left of it the code of each step, right of it what fell out. Break the code of the 577 level over two lines, after "then":

| rows | code | what goes out |
| --- | --- | --- |
| 620 | `pd.read_csv("data/bookings_raw.csv")` | |
| 600 | `.drop_duplicates()` | 20 repeated rows |
| 585 | `.dropna(subset=["nights"])` | 15 without nights |
| 577 | `pd.to_datetime(..., errors="coerce")`, then `.dropna(subset=["check_in"])` | 8 without a date |

  Grey note at the last edge: "the text `not given` is no date, so it becomes empty first".
  Below the funnel, a small paper "same rows, repaired": `" Confirmed"`, `"CONFIRMED"` and `"confirmed "` with one arrow to `confirmed` (label `.str.strip().str.lower()`); `"830,000"` with an arrow to `830000` (label `.str.replace(",", "")`, then `pd.to_numeric`). Beside that paper three counts, headed "the 600 rows": `confirmed 453`, `cancelled 86`, `pending 61`.
- **Accent:** violet behind `577`. No blue.
- **Bubbles:**
  - linh: "where did the other 43 go?"
  - an: "20 repeats, 15 without nights, 8 without a date."

#### `3-08-sql-inside-python.js`

- **Reader gets:** DuckDB is a database that runs inside your script and can query files directly, with values passed as parameters.
- **Caption:** "then an finds a database that is just an import. SQL is back."
- **People:** an (left, `wave`, happy), tuan (right, neutral).
- **Draw:** an editor:

```python
import duckdb

sql = """
    SELECT COUNT(*) AS stays,
           SUM(b.amount_vnd)::BIGINT AS revenue_vnd
    FROM 'data/bookings.csv' AS b
    JOIN 'data/listings.csv' AS l
      ON l.listing_id = b.listing_id
    WHERE b.status = 'confirmed' AND l.city = $city
"""
print(duckdb.sql(sql, params={"city": "Da Nang"}).df())
```

  Result as a small table: `stays 114`, `revenue_vnd 367880000`. Grey labels: at the file name "a file, used as a table"; at `$city` "the value goes in here, never glued into the SQL". Beside the code a script-shaped box with a small `cyl` "duckdb" inside it: "no server, no password".
- **Accent:** violet behind `367880000`. Blue: an arrow from `"Da Nang"` to `$city`.
- **Bubbles:**
  - an: "same number as pandas. two ways, one answer."
  - tuan: "good. that is how you check yourself."

#### `3-09-load-it-twice.js`

- **Reader gets:** a load script will run again one day, so build the table new each time instead of adding the same rows.
- **Caption:** "an keeps the table in a file. then the script runs twice by accident."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** two lanes, each with a `cyl` after run 1 and a `cyl` after run 2. Lane 1, hand-drawn cross:

```sql
INSERT INTO bookings SELECT ...
```

  cylinders: `600`, then `1200`. Lane 2, hand-drawn tick:

```sql
CREATE OR REPLACE TABLE bookings AS SELECT ...
```

  cylinders: `600`, then `600`. At the bottom a small editor strip:

```python
with duckdb.connect("workspace/homestay.duckdb") as con:
```

  Grey notes: at the strip "the table stays in this file after the script ends"; between the lanes "same result however often it runs: idempotent".
- **Accent:** violet behind `1200`. No blue.
- **Bubbles:**
  - an: "every booking is in there twice."
  - tuan: "scripts run again. build it new, do not add."

#### `3-10-parquet.js`

- **Reader gets:** a Parquet file keeps the type of every column, so nobody has to guess what is a date or a number.
- **Caption:** "bao wants the confirmed march bookings as a file. an does not send a CSV."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** an editor:

```python
con.execute("""
    COPY (
        SELECT booking_id, check_in, nights, amount_vnd
        FROM bookings
        WHERE status = 'confirmed'
          AND strftime(check_in, '%Y-%m') = '2026-03'
        ORDER BY booking_id
    ) TO 'workspace/march.parquet' (FORMAT parquet)
""")
```

  Below it two papers side by side. `march.csv` in `GREY`, headed "everything is text": `B0002,2026-03-01,10,17700000`. `march.parquet`, drawn as four columns, each with its type on top: `booking_id varchar`, `check_in date`, `nights int64`, `amount_vnd int64`, and three rows: `B0002 2026-03-01 10 17700000`, `B0005 2026-03-04 1 1230000`, `B0014 2026-03-06 10 8200000`. Under it "78 rows, confirmed only".
- **Accent:** violet behind the row of types. No blue.
- **Bubbles:**
  - bao: "78 stays in march. and the dates are real dates?"
  - an: "yes. the types travel with the file."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** small grey "chapter 3", then "what an learned" at about 90px.
- **People:** an (left, happy), with room for the bubble above.
- **Draw:** five lines, 48px, each with a rough bullet: "one line works on a whole column"; "filter, merge, groupby: WHERE, JOIN, GROUP BY"; "change rows with .loc, in one step"; "count the rows after every step"; "a load must be safe to run twice".
- **Accent:** violet behind "safe to run twice". No blue.
- **Bubbles:**
  - an (`think:true`): "but i still download the file myself."

### Chapter 4: it runs without an (stages 7 and 8)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about a script that fetches its own data, checks itself, and runs while everybody sleeps.
- **Caption:** `cChapter('chapter 4', 'it runs without an', 'an stops downloading files, and builds a script for the night')`.
- **People:** none.
- **Draw:** a doodle: a moon, a small window with a dark room, and on the table a laptop with `$ ` and a cursor.
- **Accent:** no extra violet. Blue: the moon's outline.
- **Bubbles:** none.

#### `4-02-ask-an-api.js`

- **Reader gets:** an API answers requests over the web with a status code and data, and you check the code before you use the data.
- **Caption:** "tuan will not open the app database to scripts. he offers an API instead."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** at the top a small editor:

```python
url = "http://127.0.0.1:8642"
r = requests.get(f"{url}/listings/L12", timeout=10)
print(r.status_code, r.json()["name"])
```

  Below it a counter like in a shop, a box labelled "API" behind it. Two notes go in, two answers come out. First pair: `GET /listings/L12` and `200` with `River House 12`. Second pair: `GET /listings/L99` and `404` with `{'error': 'no listing L99'}`. Behind the box, a `cyl` "app db", reached only by the box. Three grey lines: "200: it worked", "404: not found", "503: the server cannot answer right now". Grey notes: at the url "a practice API on an's own computer"; at `timeout=10` "do not wait for ever".
- **Accent:** violet behind `404`. No blue.
- **Bubbles:**
  - an: "a 404 does not stop my script?"
  - tuan: "no. call raise_for_status, or you load an error."

#### `4-03-keep-the-token-out.js`

- **Reader gets:** a token is a secret that proves who you are, so it lives in the environment and never in the code.
- **Caption:** "payouts to hosts are private. the API wants to know who is asking."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a terminal `$ export PRACTICE_API_TOKEN=demo-token`, then an editor:

```python
token = os.environ["PRACTICE_API_TOKEN"]
r = requests.get(
    "http://127.0.0.1:8642/payouts",
    headers={"Authorization": f"Bearer {token}"},
    timeout=10,
)
print(r.status_code)
```

```text
200
```

  Below, two paths: "no token" to `401` with `{'error': 'missing or wrong token'}`, and "with the token" to `200`. Beside the editor a paper going into a box "git", with the token crossed out: "code goes to git. the token does not".
- **Accent:** violet behind `os.environ["PRACTICE_API_TOKEN"]`. No blue.
- **Bubbles:**
  - an: "why not write it in the file?"
  - tuan: "then everybody who reads the repo has it."

#### `4-04-every-page.js`

- **Reader gets:** a long list comes one page at a time, so loop until there is no next page and compare your count with the total.
- **Caption:** "an asks for the bookings and gets 100. but there are 600."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** an editor:

```python
page, rows = 1, []
while page is not None:
    params = {"page": page, "per_page": 100}
    r = requests.get(url, params=params, timeout=10)
    r.raise_for_status()
    answer = r.json()
    rows.extend(answer["bookings"])
    page = answer["next_page"]
print(len(rows), answer["total"])
```

```text
600 600
```

  Below, six papers in a row, "page 1" to "page 6", 100 bookings each, joined by arrows labelled `next_page` with `2`, `3`, `4`, `5`, `6`; the last one points to `None`, "stop". Grey note: `url` "ends in /bookings".
- **Accent:** violet behind `600 600`. Blue: the last arrow, to `None`.
- **Bubbles:**
  - an: "with only page 1, the script runs and is wrong."
  - tuan: "so compare your count with the total."

#### `4-05-retry-with-patience.js`

- **Reader gets:** a busy server may work a second later, so try again, wait longer each time, and give up in the end.
- **Caption:** "at night the server is sometimes busy. an teaches the script to be patient."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a timeline: request, `503`, a gap "wait 1 second", request, `503`, a longer gap "wait 2 seconds", request, `200` with `{'usd_vnd': 25400}`. Under it a second, short timeline: request, `404`, "stop. asking again will not help". Then an editor:

```python
for attempt in range(tries):
    r = requests.get(url, timeout=10)
    if r.status_code < 500 or attempt == tries - 1:
        break
    time.sleep(pause * 2**attempt)
r.raise_for_status()
```

  Grey notes: `tries` "4"; `pause` "1 second"; at the last line "still failing? stop, so somebody sees it".
- **Accent:** violet behind `200`. Blue: a circle around the longer gap.
- **Bubbles:**
  - an: "wait one second, then two, then four."
  - tuan: "and stop after four tries. never knock for ever."

#### `4-06-test-the-edges.js`

- **Reader gets:** a test is code that checks your code, and the best tests stand on both sides of the point where the answer changes.
- **Caption:** "bao's refund rule has two edges. mistakes like to live there."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** a number line of days before check-in from 0 to 20. Below 7: `0%`; 7 to 13: `50%`; 14 and more: `100%`. Four dots on 6, 7, 13 and 14. Under it an editor:

```python
def test_full_refund_from_14_days():
    assert refund(1_000_000, 14) == 1_000_000


def test_no_refund_below_7_days():
    assert refund(1_000_000, 6) == 0
```

  Then two results next to each other, the left one narrow (300px), the right one wide (850px). Left, "the rule as it is": `4 passed`. Right, "somebody types > instead of >=": `1 failed, 3 passed` and

```text
assert refund(1_000_000, 14) == 1_000_000
assert 500000 == 1000000
```

  Grey note: "pytest runs every function whose name starts with test". Grey note under the editor: "two of the four tests".
- **Accent:** violet behind `1 failed`. Blue: a circle around the dot on 14.
- **Bubbles:**
  - bao: "cancel 14 days before, get everything back."
  - an: "one wrong sign, and the test on day 14 fails."

#### `4-07-a-project-with-uv.js`

- **Reader gets:** pyproject.toml says which packages a project needs, and uv.lock records the exact versions so every computer gets the same ones.
- **Caption:** "an's script needs its own project, so that it works on tuan's computer too."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a terminal:

```text
$ uv init --no-package booking-report
$ cd booking-report
$ uv add duckdb
$ uv add --dev pytest
$ uv run main.py
Hello from booking-report!
```

  Do not draw what the first four commands print. Below it: a paper `pyproject.toml` with `"duckdb>=2.0.1"` ("what is allowed"), an arrow to a paper `uv.lock` with `duckdb 2.0.1` ("what you got"), and arrows from it to two laptops, "an" and "tuan", each with `duckdb 2.0.1` in a small box `.venv`. At tuan's laptop: `$ uv sync`. Grey note: "both files go into git. .venv does not".
- **Accent:** violet behind `uv.lock`. No blue.
- **Bubbles:**
  - an: "it works on my computer."
  - tuan: "now it works on mine. one command."

#### `4-08-a-script-with-an-exit-code.js`

- **Reader gets:** a script for the night takes its input from the command line, and its exit code tells the caller whether it worked.
- **Caption:** "at night nobody reads the screen. so the script answers with a number."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a large terminal with two runs:

```text
$ python report_script.py data/bookings.csv --month 2026-03
2026-03: 78 bookings, 249,470,000 VND
$ echo $?
0
$ python report_script.py data/booking.csv --month 2026-03
ERROR:root:file not found: data/booking.csv
$ echo $?
1
```

  Keep each command on one line: use 38px and a frame 1360px wide. Below it a script box with three ways out: "result: print", "messages: logging", "exit code: 0 or 1", the last one going to a clock labelled "scheduler". Two grey lines: "0: it worked", "anything else: it failed". Grey note: "78: confirmed bookings only".
- **Accent:** violet behind the `1` at the end. Blue: the arrow from the exit code to the clock.
- **Bubbles:**
  - an: "one letter missing in the name, and it says 1."
  - tuan: "zero means sleep. anything else means wake somebody."

#### `4-09-all-or-nothing.js`

- **Reader gets:** a transaction makes a group of steps all happen or none, so a failed load leaves the old rows in place.
- **Caption:** "the load deletes the old rows, then puts in new ones. what if it breaks in between?"
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** an editor:

```python
try:
    con.begin()
    con.execute("DELETE FROM bookings")
    con.executemany(
        "INSERT INTO bookings VALUES (?, ?)", new_rows
    )
    con.commit()
except duckdb.Error as error:
    con.rollback()
    print("load failed:", type(error).__name__)
```

```text
load failed: ConversionException
```

  Below, three `cyl` in a row: "before": `B0002 17700000`, `B0005 1230000`; "after DELETE": empty, drawn in `GREY` with a dotted outline, with a slip bouncing off it: `B0005 not a number`; "after rollback": the same two rows as before.
- **Accent:** violet behind the rows of the third cylinder. Blue: the arrow labelled `rollback` from "after DELETE" to "after rollback".
- **Bubbles:**
  - an: "the insert failed. are the old rows gone?"
  - tuan: "no. all of it happens, or none of it."

#### `4-10-the-nightly-load.js`

- **Reader gets:** the nightly load joins everything: fetch every page, refuse an empty answer, and replace one month in one transaction.
- **Caption:** "an puts the pieces together. one month, fetched, checked and loaded."
- **People:** an (left, `wave`, happy), tuan (right, happy).
- **Draw:** a flow of four boxes with arrows: "API", "fetch every page", "any rows? if not, stop", "replace the month, all or nothing", then a `cyl` `bookings`. Under it an editor:

```python
def run(base_url, db_path, month):
    rows = fetch_month(base_url, month)
    if not rows:
        raise ValueError(f"no bookings for {month}")
    return load_month(db_path, month, rows)
```

  Then a table with three runs:

| month | result |
| --- | --- |
| 2026-03 | 99 rows |
| 2026-03 again | 99 rows |
| 2027-03 | ValueError: no bookings for 2027-03 |

  Grey note: "99: march bookings with any status".
- **Accent:** violet behind the second `99 rows`. No blue.
- **Bubbles:**
  - an: "i ran it twice. still 99."
  - tuan: "then i trust it at night."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** small grey "chapter 4", then "what an learned" at about 90px.
- **People:** an (left, happy), with room for the bubble above.
- **Draw:** five lines, 48px, each with a rough bullet: "check the status code, then read the data"; "collect every page, compare with the total"; "retry a busy server, then give up"; "test both sides of every edge"; "all or nothing, and an honest exit code".
- **Accent:** violet behind "every edge". No blue.
- **Bubbles:**
  - an (`think:true`): "tomorrow morning i do nothing. i hope."

### Epilogue

#### `5-01-the-next-morning.js`

- **Reader gets:** the work an did by hand each morning is now a script that ran before anybody woke up.
- **Caption:** "epilogue: the next morning, the answer is there before an is."
- **People:** linh (left, happy, beside a screen), an (right, `wave`, happy).
- **Draw:** the ring of 1-02 again, small, all five boxes now ticked by hand and labelled "python" (box 4 "python, with SQL inside"). In its middle: "ran at night". Beside linh a browser frame titled "march 2026" with two lines, large: `78 confirmed stays` and `249,470,000 VND`. A clock labelled "scheduler" with an arrow to the ring.
- **Accent:** violet behind `249,470,000 VND`. Blue: the arrow from the clock.
- **Bubbles:**
  - linh: "the number was here at seven. were you up all night?"
  - an: "no. i slept."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you write these scripts yourself.
- **Caption:** "the end" by hand at about 130px, then "reading code is not enough. write it." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal frame with three lines: `$ cd ~/learn_python`, `$ source .venv/bin/activate`, `$ python-learn`. Under it, 50px: "the course: python for data", then `https://marklearndata.com/courses/#python` on its own line, then in grey "9 stages, 37 exercises, mac and windows (WSL)."
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a frame, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every code line, table row and number with this brief, character by character: quotes, commas,
underscores, brackets, indents. Re-render until clean (usually two passes).

## Build the PDF

After all 48 pages are in `comics/python/images/`, from the root of the worktree:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/python/images pdfs/python-comic.pdf
```

It binds every PNG in `comics/python/images/` in file-name order. The `<img>` list in `comics/python/index.html`
is written by hand, with alt text taken from each page's "Reader gets" sentence. After adding or removing a page,
update that list and rebuild the PDF.
