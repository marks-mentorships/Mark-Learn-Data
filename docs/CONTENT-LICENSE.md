Creative Commons Attribution 4.0 International (CC BY 4.0)

Copyright (c) 2026 Mark Pham

The content in this repository is licensed under CC BY 4.0. That covers:

- the drawings under `decks/`: the images, the scene scripts in `decks/*/src/`
  that produce them, and each deck's `slides.js` (titles, alt text, notes)
- the comics under `comics/`: the page images, the scene scripts in
  `comics/*/src/`, each comic's `BRIEF.md`, `comics/BRIEF.md` and the link previews (`comics/*/social.png`)
- the cheat sheets under `cheatsheets/`: the sheet images, their thumbnails, the scene scripts in
  `cheatsheets/*/src/`, the same entries as text on each sheet's page and `cheatsheets/BRIEF.md`
- the drawings in `assets/drawings/`: the course map, the learning paths and their scene scripts in `assets/drawings/src/`
- the PDFs in `pdfs/`, which bind those images
- the drawings in the home page video and its poster (`assets/video/`). Its music is not ours: "Happy Beats /
  Business Moves Vol. 9" by Sascha Ende (https://ende.app/en), CC BY 4.0, shortened and mixed
- the video posters in `videos/`, and the text of the videos page
- the YouTube banner and thumbnails (`videos/channel-banner.png`, `videos/thumbs/`) and their scene scripts in `videos/src/`
- the prose in `README.md` and `GLOSSARY.md`, and the text of the home page,
  the comics library and the course catalogue (`tools/courses.config.json`)

You may share and adapt it for any purpose, including commercially, as long as
you give appropriate credit, link to the license, and say if you made changes.

Suggested credit: "Learn Data by Mark Pham,
https://github.com/marks-mentorships/learn-data, CC BY 4.0"

Full legal text: https://creativecommons.org/licenses/by/4.0/legalcode

All code is licensed under the MIT License in ../LICENSE: the tools in
`tools/` (including `comic-kit.js` and `thumb-kit.js`), the deck and comic pages (`decks/*/index.html`,
`comics/*/index.html`), the home page
(`index.html`), the page builders, `comics/reader.js`, the search page, the CSS files,
and anything else not listed here.

## Lessons and glossary terms from the courses

The pages, images and data under `courses/<slug>/` are copied from the course repos, and
`glossary/` also quotes the `GLOSSARY.md` of those repos and of learn_engine. They keep the licence
of the repo they come from. Copyright (c) 2026 Mark Pham.

| Source | Licence |
| --- | --- |
| https://marklearndata.com/courses/snowflake/ | CC BY 4.0 |
| https://marklearndata.com/courses/ai-agents/ | CC BY 4.0 |
| https://github.com/marks-mentorships/learn_terminal | MIT |
| https://github.com/marks-mentorships/learn_git_github | MIT |
| https://github.com/marks-mentorships/learn_sql | MIT |
| https://github.com/marks-mentorships/learn_python | MIT |
| https://github.com/marks-mentorships/learn_docker | MIT |
| https://github.com/marks-mentorships/learn_ingestion | MIT |
| https://github.com/marks-mentorships/learn_data_modeling | MIT |
| https://github.com/marks-mentorships/learn_dashboards | MIT |
| https://marklearndata.com/courses/streaming/ | MIT |
| https://marklearndata.com/courses/terraform/ | MIT |
| https://marklearndata.com/courses/cicd/ | MIT |
| https://marklearndata.com/courses/capstone/ | MIT |
| https://github.com/marks-mentorships/learn_engine | MIT, also Copyright (c) 2026 Vu Trinh |

`search/index.json` and `search/index-more.json` hold short extracts of all of the above, under the same terms.

## The tutor prompt

The tutor text in `courses/tutor.js` (the constant `TUTOR`, which the box "Study this with an AI tutor" copies) is
adapted from the `socratic-tutor` skill of Jane Street, https://github.com/janestreet/agent_skills, under the MIT License:

    The MIT License

    Copyright (c) 2026 Jane Street Group, LLC <opensource-contacts@janestreet.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

## The analytics stack deck and comic

"The analytics stack, drawn" and its comic explain concepts from The Analytics Setup
Guidebook (https://cdn.holistics.io/guidebook/the-analytics-stack-guidebook.pdf), a free book by
Holistics. The text and drawings are original. No text or figures from the book
are reproduced, and this project is not affiliated with Holistics.

## Removed courses

The courses removed from the main branch keep their original licence
terms and credits: course content is CC BY 4.0, code is MIT, and the
Airflow course (airflow/) is
Copyright (c) 2026 Mark Pham and Vu Trinh.
