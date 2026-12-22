# Learn Data

Core data ideas, one hand-drawn sketch at a time. Each deck is a set of slides
drawn in black ink with a violet highlighter, shown as a plain static web page.

## Decks

| Deck | Slides | About |
| --- | --- | --- |
| [The analytics stack, drawn](decks/analytics-stack/) | 47 | A talk for people getting into data. Follows the book's table of contents: 1 high-level overview, 2 centralizing data, 3 data modeling for analytics, 4 using data, 5 conclusion. Also as a [PDF](pdfs/the-analytics-stack-drawn.pdf). |

## Comics

| Comic | Pages | About |
| --- | --- | --- |
| [The analytics stack, the comic](comics/analytics-stack/) | 48 | The deck's four chapters as a story about the first data analyst at a small homestay app. Read it in the browser or as a [PDF](pdfs/the-analytics-stack-comic.pdf). |

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | The home page. |
| `decks/<slug>/` | A slide deck: `index.html` (the viewer), `slides.js`, `src/` (one scene script per slide), `images/`. |
| `comics/<slug>/` | A comic: `index.html` (the reader), `src/` (one scene script per page), `images/`, `BRIEF.md`. |
| `tools/` | `render.mjs` (scene scripts to PNG), `pdf.mjs` (PNGs to one PDF), `comic-kit.js` (speech bubbles, captions). |
| `pdfs/` | Every generated PDF (one per deck or comic). |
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

## Add a deck

1. Make `decks/<slug>/` with `src/NN-*.js` (one scene script per slide), `images/` and `slides.js`.
2. Copy `index.html` from an existing deck and update the title, description and og tags.
3. Render the images.
4. Add a card to the root `index.html`.

## Add a comic

1. Make `comics/<slug>/` with:
   - `BRIEF.md`: the cast, the story arc, the file names and the page rules. Start from
     [the analytics stack brief](comics/analytics-stack/BRIEF.md).
   - `src/<chapter>-<NN>-<slug>.js`: one scene script per page, with `// size: 1500x2000`,
     `// out: comics/<slug>/images/<same name>.png` and `// kit: tools/comic-kit.js` headers.
   - `images/`: the rendered pages, and nothing else.
   - `index.html`: the reader. Copy it from an existing comic, then update the title, description,
     og tags, text, links and the `<img>` list (one per page, in file-name order, with alt text from
     the page's "Reader gets" line).
2. Render the pages and build the PDF, with Node 22 (see `.nvmrc`):

   ```sh
   nvm use
   node tools/render.mjs comics/<slug>/src/*.js
   node tools/pdf.mjs comics/<slug>/images pdfs/<name>-comic.pdf
   ```

3. Add a card to the root `index.html` and a row to the Comics table above.

Rules:

- Do not edit anything in `tools/` for one comic.
- Never run `render.mjs` with no arguments: it renders every deck and comic.
- Open and look at every PNG you render. Fix cut-off text, overlaps and wrong data.

## The courses

The hands-on courses live in their own repos:

- [learn_terminal](https://github.com/marks-mentorships/learn_terminal)
- [learn_git_github](https://github.com/marks-mentorships/learn_git_github)
- [learn_snowflake](https://github.com/marks-mentorships/learn_snowflake)
- [learn_ai_agents](https://github.com/marks-mentorships/learn_ai_agents)
- learn_dbt
- learn_airflow
- learn_spark

## Licence

Code (the renderer, the deck pages, the home page) is MIT, see [LICENSE](LICENSE).
Drawings, their scene scripts, slide text and README prose are CC BY 4.0, see
[docs/CONTENT-LICENSE.md](docs/CONTENT-LICENSE.md).

## Credit

"The analytics stack, drawn" explains concepts from
[The Analytics Setup Guidebook](https://cdn.holistics.io/guidebook/the-analytics-stack-guidebook.pdf), a free
book by Holistics. The words and drawings are our own. No book text or figures are
reproduced, and this project is not affiliated with Holistics.

By [Mark Pham](https://github.com/MarkPhamm), from [The Analytics Engineer's Handbook](https://markphammm.substack.com/).
