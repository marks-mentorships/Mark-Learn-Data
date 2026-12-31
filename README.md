# Learn Data

Learn how data work is done, from free hand-drawn comics, a slide deck and hands-on courses
you run in your own terminal. A plain static site: <https://marklearndata.com/>.

## The shared look

The site is part of <https://markmentorship.com/> and looks like it. `site.css` holds the tokens,
type, header, button, card, footer and cookie banner, copied from that site's `assets/style.css`:
change the look there first, then copy it here. Fonts and the logo live in `assets/`, so no page
loads anything from the other domain.

`tools/nav.mjs` writes the shared markup of every page: canonical address, ecosystem bar, header,
mentor call, footer and cookie banner. In pages made by hand it sits between `<!-- chrome:* -->`
marks (also in `404.html`): do not edit inside them. The builders import the same functions. The deck viewer gets only the
ecosystem bar and the font (`eco.css`).

`consent.js` asks before counting visits. Nothing is requested from Google Tag Manager or Microsoft
Clarity until the visitor says yes. It links visits across both domains and sends `mentor_click` for
links to the note form.

`site.js` runs the phone "sections" drawer, the copy buttons on commands, and the keys `n` and `p` in a lesson. It
also remembers which lessons a reader has read, for the ticks and the "continue" link. That list stays in the
reader's browser (`localStorage`). After a change to it, serve the site (see "View locally") and run
`node tools/check-lessons.mjs http://localhost:8000`.

## Site map

| Page | What it is | How it is made |
| --- | --- | --- |
| `index.html` | The home page | by hand; its video block by `tools/build-videos.mjs`, its courses block and its counts by `tools/build-catalogue.mjs` |
| `courses/` | The learning path: every course, in order | `tools/build-catalogue.mjs` |
| `courses/<slug>/` | One page per course, with its lessons where they are on the site | `tools/sync-lessons.mjs` (the open repos also every night); `tools/build-catalogue.mjs` for dbt, Airflow and Spark |
| `courses/covers/` | The small comic cover on each course card, on the home page and in the comics library | by hand, see below |
| `comics/` | The comics library | `tools/build-comics-index.mjs` |
| `comics/<slug>/` | One comic: the reader page | by hand, with the shared `comics/reader.js` and `reader.css` |
| `videos/` | The YouTube videos, played on the page | `tools/build-videos.mjs`, which also puts each video into the comic it was made from |
| `cheatsheets/` | The cheat sheets, one per course | `tools/build-cheatsheets-index.mjs` |
| `cheatsheets/<slug>/` | One cheat sheet as text, with a copy button for every command | `tools/build-cheatsheets-index.mjs`, from `src/sheet.js`; the shared `cheatsheets/page.js` and `page.css` (on top of `courses/lessons.css`) by hand |
| `decks/analytics-stack/` | The slide deck | by hand |
| `glossary/` | Terms from this site and the courses | `tools/build-glossary.mjs` |
| `search/` | Search over all of the above | page by hand, `index.json` and `index-more.json` by `tools/build-search.mjs` |

## Decks

| Deck | Slides | About |
| --- | --- | --- |
| [The analytics stack, drawn](decks/analytics-stack/) | 47 | A talk for people getting into data. Follows the book's table of contents: 1 high-level overview, 2 centralizing data, 3 data modeling for analytics, 4 using data, 5 conclusion. Also as a [PDF](pdfs/the-analytics-stack-drawn.pdf). |

## Comics

| Comic | Pages | About |
| --- | --- | --- |
| [The analytics stack, the comic](comics/analytics-stack/) | 48 | The deck's four chapters as a story about the first data analyst at a small homestay app. Read it in the browser or as a [PDF](pdfs/the-analytics-stack-comic.pdf). |
| [The terminal](comics/terminal/) | 48 | A first terminal, up to a first pull request. [PDF](pdfs/terminal-comic.pdf). |
| [Git and GitHub](comics/git-github/) | 48 | Save, undo, branch and review. [PDF](pdfs/git-github-comic.pdf). |
| [Learn Snowflake](comics/snowflake/) | 48 | Run Snowflake without a surprise bill. [PDF](pdfs/snowflake-comic.pdf). |
| [AI agents](comics/ai-agents/) | 48 | Use an agent, build one, fence it in, measure it. [PDF](pdfs/ai-agents-comic.pdf). |
| [dbt](comics/dbt/) | 48 | Loose SQL scripts become a tested dbt project. [PDF](pdfs/dbt-comic.pdf). |
| [Learn Airflow](comics/airflow/) | 48 | Cron scripts become Airflow pipelines. [PDF](pdfs/airflow-comic.pdf). |
| [Learn Spark](comics/spark/) | 48 | A log too big for one laptop. [PDF](pdfs/spark-comic.pdf). |
| [Short comics](comics/#concepts) | 12 each | One choice per comic: which one, and when. Each has its own PDF. |

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | The home page. |
| `decks/<slug>/` | A slide deck: `index.html` (the viewer), `slides.js`, `src/` (one scene script per slide), `images/`. |
| `comics/<slug>/` | A comic: `index.html` (the reader), `src/` (one scene script per page), `images/`, `BRIEF.md`. |
| `courses/`, `glossary/`, `search/` | See the site map. `courses/lessons.css` also styles the glossary, search and cheat sheet pages. `courses/quiz.js` runs the questions under a lesson, `courses/tutor.js` the tutor box. |
| `site.css` | The shared look (every page except the deck viewer). The block between `base:start` and `base:end` is byte-identical in `assets/style.css` of markmentorship.com. |
| `eco.css` | The ecosystem bar and the font for the deck viewer, a copy of the rules in `site.css`. |
| `404.html`, `decks/index.html` | The page GitHub Pages shows at an unknown address, and the redirect from `/decks/` to the deck. |
| `consent.js`, `site.js`, `assets/` | Cookie choice and visit counting; the phone drawer, copy buttons and read lessons; fonts, logo and the home page video. |
| `sitemap.xml` | Every `index.html` and lesson page. `tools/build-sitemap.mjs` writes it. |
| `GLOSSARY.md` | The terms of this site, shown on the glossary page. |
| `tools/` | `render.mjs` (scene scripts to PNG), `pdf.mjs` (PNGs to one PDF), `comic-kit.js` (speech bubbles, captions), `nav.mjs` (the markup every page shares) and the page builders. `courses.config.json` holds the course list. |
| `pdfs/` | Every generated PDF (one per deck or comic), and `comic-covers.pdf`: a poster and the 45 comic covers. |
| `docs/` | The content licence. |

## View locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/decks/analytics-stack/>. Arrow keys move between
slides, `N` shows the notes (with the book section and page each slide draws on), `T` opens the contents, and the URL hash (`#7`) links to a slide.

## Render the drawings

Needs Node 22 (see `.nvmrc`). Details in [tools/README.md](tools/README.md).

```sh
cd tools && npm install && cd ..
npx --prefix tools playwright install chromium-headless-shell   # once
node tools/render.mjs                    # every deck and comic
```

The comic's pages and PDF (rules in [comics/analytics-stack/BRIEF.md](comics/analytics-stack/BRIEF.md)):

```sh
node tools/render.mjs comics/analytics-stack/src/*.js
node tools/pdf.mjs comics/analytics-stack/images pdfs/the-analytics-stack-comic.pdf
node tools/pdf.mjs decks/analytics-stack/images pdfs/the-analytics-stack-drawn.pdf
```

## Rebuild the generated pages

Never edit a generated page by hand: change its builder or its source, then run the builder.
Needs Node 22 and `npm install` in `tools/`. Run them in this order, because later ones read what
earlier ones wrote:

```sh
SRC=..                                    # the folder that holds up-to-date course checkouts
node tools/nav.mjs                        # header, footer and banner in the pages made by hand
node tools/build-catalogue.mjs "$SRC"     # courses/index.html, courses/courses.json, the courses block and the counts in the home page
node tools/build-comics-index.mjs         # comics/index.html, comics/*/social.png
node tools/build-videos.mjs               # videos/index.html, the video blocks in the home page and the comics
node tools/build-cheatsheets-index.mjs    # cheatsheets/index.html, cheatsheets/<slug>/index.html, cheatsheets/thumbs/ (Mac only: it calls sips, and cwebp: brew install webp)
node tools/sync-lessons.mjs "$SRC"        # courses/<slug>/
node tools/build-glossary.mjs "$SRC"      # glossary/index.html
node tools/build-search.mjs               # search/index.json, search/index-more.json
node tools/build-sitemap.mjs              # sitemap.xml
```

| You changed | Run |
| --- | --- |
| A course's status, text or order (`tools/courses.config.json`) | everything from `build-catalogue.mjs` on |
| The header, footer or banner (`tools/nav.mjs`) | everything |
| A page added or removed | `build-sitemap.mjs` |
| A new YouTube video (a line in `tools/build-videos.mjs`, a poster in `videos/`) | `build-videos.mjs`, `build-comics-index.mjs`, `build-search.mjs` |
| A comic page or a slide | `build-search.mjs`, after the image and PDF |
| A cheat sheet (`cheatsheets/<slug>/src/sheet.js`) | `build-cheatsheets-index.mjs`, `build-search.mjs`, after the image and PDF |
| A lesson (`sync-lessons.mjs`) | `build-search.mjs`, `build-sitemap.mjs` |
| A `GLOSSARY.md` | `build-glossary.mjs`, `build-search.mjs` |
| `courses/sql/run.js`, which runs the queries of the SQL lessons in the page | serve the site (see [View locally](#view-locally)), then `check-sql-run.mjs http://localhost:8000` and `check-lessons.mjs http://localhost:8000` |

A course card, the home page and the comics library show `courses/covers/<slug>.webp`, a small copy of the comic
cover. `build-catalogue.mjs` and `build-comics-index.mjs` stop if one is missing. Make it once, and again when the
cover changes. The second line is the deck cover on the home page:

```sh
cwebp -q 80 -resize 480 640 comics/<slug>/images/0-01-cover.png -o courses/covers/<slug>.webp
cwebp -q 80 -resize 1480 0 decks/analytics-stack/images/01-cover.png -o decks/analytics-stack/cover.webp
```

The three step drawings on the home page (`assets/drawings/path-*.webp`) are small on purpose: they load with the first screen.
The line that makes each one is at the top of its script in `assets/drawings/src/`.

A comic page is also stored as a lossless WebP beside its PNG: the same pixels at under half the bytes. `render.mjs`
writes it (it needs `cwebp`: `brew install webp`), and the reader page loads it through `srcset`. The PNG stays
as `src`, for the PDF and the search index.

Counts, lessons and terms are only as fresh as the checkouts in `$SRC`: pull them first. A course
that is missing there silently gives no glossary terms.

`.github/workflows/sync-lessons.yml` runs `sync-lessons.mjs`, `build-search.mjs` and `build-sitemap.mjs`
every night for the eight courses with an open repo, and commits what changed. The catalogue and the glossary are
rebuilt by hand. So are the lessons of the six courses whose repo is private but whose lessons are on the site
(Snowflake, Streaming, Terraform, CI/CD, AI agents, Capstone): the nightly job cannot read a private repo, so
after changing one of their lessons run `node tools/sync-lessons.mjs "$SRC" learn_snowflake` (or the repo you
changed), then `build-search.mjs` and `build-sitemap.mjs`. Only the courses in `webLessons` of
`tools/courses.config.json` may be synced: `sync-lessons.mjs` refuses the others, turns a link to the private
repo of one of them into a link to its course page, and stops if it finds another private link, a secret, a
local path, HTML that is not plain lesson markup, or an image that is not a clean PNG (it
also strips image metadata).

A lesson picture is a PNG in the course repo and a lossless WebP here: the same pixels at under half the bytes.
`sync-lessons.mjs` makes it with `cwebp` (`brew install webp`) when the PNG is new or changed. `courses/<slug>/images.json`
holds the hash of each PNG for that: it is generated, do not edit it.

For a course with an open repo, `sync-lessons.mjs` also reads the quiz files that `curriculum.yaml` names and
puts each question under the lesson its `related_item` names, as a "Check yourself" block. It prints how many
questions found a lesson. `courses/quiz.js` gives a wrong first pick one more try, then marks the answer and shows the
explanation. The quiz of a course with a private repo stays in the repo.

Every lesson and every course page with lessons ends with the box "Study this with an AI tutor". `courses/tutor.js`
copies a prompt for a chat AI (Claude, ChatGPT): the tutor text, which is in that file once, then the course, its
stages, the lesson, the lessons the reader has read and the questions missed on the page. Nothing is sent anywhere:
the reader pastes the prompt. What the tutor says to save can be pasted back into the box; it stays in the reader's
browser, for each course. After a change to it, run `check-lessons.mjs` as for `site.js`.

From `learn_sql` it also copies `data/load.sql` and the CSV files that file names into `courses/sql/data/`.
`courses/sql/run.js`, which runs the queries, is written by hand: the script reads it back before it empties the folder.

## Add a deck

1. Make `decks/<slug>/` with `src/NN-*.js` (one scene script per slide), `images/` and `slides.js`.
2. Copy `index.html` from an existing deck and update the title, description and og tags.
3. Render the images.
4. Add a card to the root `index.html`, then run `build-search.mjs`.

## Add a comic

1. Make `comics/<slug>/` with:
   - `BRIEF.md`: the cast, the story arc, the file names and the page rules. Start from
     [the analytics stack brief](comics/analytics-stack/BRIEF.md).
   - `src/<chapter>-<NN>-<slug>.js`: one scene script per page, with `// size: 1500x2000`,
     `// out: comics/<slug>/images/<same name>.png` and `// kit: tools/comic-kit.js` headers.
   - `images/`: the rendered pages (a PNG and its WebP copy each), and nothing else.
   - `index.html`: the reader. Copy it from an existing comic, then update the title, description,
     og tags, text, links and the `<img>` list (one per page, in file-name order, with the PNG as `src`,
     the WebP as `srcset` and alt text from the page's "Reader gets" line).
2. Render the pages and build the PDF, with Node 22 (see `.nvmrc`):

   ```sh
   nvm use
   node tools/render.mjs comics/<slug>/src/*.js
   node tools/pdf.mjs comics/<slug>/images pdfs/<name>-comic.pdf
   ```

3. Add the comic to `SERIES` in `comics/reader.js` and to `ABOUT` in `tools/build-comics-index.mjs`.
4. Make its small cover (`courses/covers/<slug>.webp`, see above). To show it on the home page, add it to the root
   `index.html`. Add a row to the Comics table above.
5. Run `nav.mjs`, `build-catalogue.mjs "$SRC"` (the count on the home page), `build-comics-index.mjs`, `build-search.mjs` and `build-sitemap.mjs`.

A short comic is 12 pages about one choice: which one, and when. The steps are the same, except:

- [comics/BRIEF.md](comics/BRIEF.md) holds the rules all short comics share. There is no cast page and there are no
  chapters, so `index.html` has no chapter links.
- `<body data-comic="<slug>" data-course="<course>">` names the folder in `courses/` that the last link opens.
- The comic goes in `CONCEPTS` in `comics/reader.js`, not in `SERIES`, and not in `ABOUT`: its card on `/comics/` shows
  the `<meta name="description">` of its own page.
- It gets no row in the Comics table, because one row stands for all of them. Keep their number even: the cards stand
  in two columns.

Rules:

- Do not change the drawing tools (`render.mjs`, `pdf.mjs`, `comic-kit.js`) for one comic.
- Never run `render.mjs` with no arguments: it renders every deck and comic.
- Open and look at every PNG you render. Fix cut-off text, overlaps and wrong data.

## The courses

The hands-on courses live in their own repos:

- [learn_terminal](https://github.com/marks-mentorships/learn_terminal)
- [learn_git_github](https://github.com/marks-mentorships/learn_git_github)
- [learn_sql](https://github.com/marks-mentorships/learn_sql)
- [learn_python](https://github.com/marks-mentorships/learn_python)
- [learn_docker](https://github.com/marks-mentorships/learn_docker)
- [learn_ingestion](https://github.com/marks-mentorships/learn_ingestion)
- [learn_data_modeling](https://github.com/marks-mentorships/learn_data_modeling)
- [learn_dashboards](https://github.com/marks-mentorships/learn_dashboards)
- learn_dbt, learn_snowflake, learn_airflow, learn_spark, learn_streaming, learn_terraform, learn_cicd,
  learn_ai_agents and learn_capstone: private, ask Mark for access. Never link to them here. `"public": false`
  in `tools/courses.config.json` is what marks a repo private for every builder.

## Licence

Code (the renderer, the deck pages, the home page) is MIT, see [LICENSE](LICENSE).
Drawings, their scene scripts, slide text and README prose are CC BY 4.0, see
[docs/CONTENT-LICENSE.md](docs/CONTENT-LICENSE.md). The lessons under `courses/` keep the licence of
the course they come from.

## Credit

"The analytics stack, drawn" explains concepts from
[The Analytics Setup Guidebook](https://cdn.holistics.io/guidebook/the-analytics-stack-guidebook.pdf), a free
book by Holistics. The words and drawings are our own. No book text or figures are
reproduced, and this project is not affiliated with Holistics.

By [Mark Pham](https://github.com/MarkPhamm), from [The Analytics Engineer's Handbook](https://markphammm.substack.com/).
