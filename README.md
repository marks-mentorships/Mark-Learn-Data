# Learn Data

Core data ideas, one hand-drawn sketch at a time. Each deck is a set of slides
drawn in black ink with a violet highlighter, shown as a plain static web page.

## Decks

| Deck | Slides | About |
| --- | --- | --- |
| [The analytics stack, drawn](decks/analytics-stack/) | 46 | A talk for people getting into data. Follows the book's table of contents: 1 high-level overview, 2 centralizing data, 3 data modeling for analytics, 4 using data, 5 conclusion. |

## Comics

| Comic | Pages | About |
| --- | --- | --- |
| [The analytics stack, the comic](comic/) | 48 | The deck's four chapters as a story about the first data analyst at a small homestay app. Read it in the browser or as a [PDF](comic/the-analytics-stack-comic.pdf). |

## View locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/decks/analytics-stack/>. Arrow keys move between
slides, `N` shows the notes (with the book section and page each slide draws on), `T` opens the contents, and the URL hash (`#7`) links to a slide.

## Render the drawings

Needs Node 22 (see `.nvmrc`). Details in [drawings/README.md](drawings/README.md).

```sh
cd drawings && npm install && cd ..
npx --prefix drawings playwright install chromium-headless-shell   # once
node drawings/render.mjs
```

The comic's pages and PDF (rules in [comic/BRIEF.md](comic/BRIEF.md)):

```sh
node drawings/render.mjs comic/src/*.js
node drawings/pdf.mjs comic/images comic/the-analytics-stack-comic.pdf
```

## Add a deck

1. Make `decks/<slug>/` with `src/NN-*.js` (one scene script per slide), `images/` and `slides.js`.
2. Copy `index.html` from an existing deck and update the title, description and og tags.
3. Render the images.
4. Add a card to the root `index.html`.

## The old courses

The five hands-on courses (terminal, dbt, Airflow, Snowflake, AI agents) live at the
[`courses-archive`](https://github.com/marks-mentorships/learn-data/tree/courses-archive) tag.
Three of them moved to their own repos, which get every new stage:
[learn_snowflake](https://github.com/marks-mentorships/learn_snowflake),
[learn_ai_agents](https://github.com/marks-mentorships/learn_ai_agents) and
[learn_terminal](https://github.com/marks-mentorships/learn_terminal).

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
