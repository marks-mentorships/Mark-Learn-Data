# Comic brief: "git and github, drawn" as a comic

A 48-page comic for the course Learn Git and GitHub (`github.com/marks-mentorships/learn_git_github`).
It continues the series that `comics/analytics-stack/` started: same format, same five people, same
homestay booking company in Hanoi. This brief is self-contained. You do not need to read the course.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The style is ink
on white, rough.js, Architects Daughter handwriting, a violet highlighter and one blue accent.

## Files

- Page scripts: `comics/git-github/src/<chapter>-<NN>-<slug>.js`, for example `comics/git-github/src/2-04-reset.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue. Use the exact file names in the page list.
- Each script writes `comics/git-github/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/git-github/images/2-04-reset.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence from the page list, on one line>
```

- Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
cd /Users/minhpham/projects/Mark-Mentorships-Hub/.run/wt/comic-git-github
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/git-github/src/2-*.js
```

  Never run `tools/render.mjs` with no arguments: that re-renders every deck and comic in the repo.
  `tools/node_modules` is already in this worktree. If it is missing, copy it from
  `/Users/minhpham/projects/Mark-Mentorships-Hub/learn-data/tools/node_modules` (it is ignored by git).

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is `comics/analytics-stack/images/0-02-cast.png`).
  Change the `// out:` line first. If you forget, you overwrite a page of the other comic.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.
`person(cx, gy, {s, pose, mood, look, to})`: pose is `rest`, `wave`, `think` or `point`; mood is `neutral`,
`happy` or `unsure`; look is -1 (left), 0 or 1 (right).
`frame(x, y, w, h, 'browser'|'terminal'|'editor', title)` returns the y where its content starts.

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

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.5 to 0.85, ground line `gy` about 1550 to 1880.
   The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most about 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, commit messages, table, file and column names keep their casing). Smallest
   text 38px. Captions 60 to 70px, bubbles 44 to 52px.
6. Real data on screens and papers: draw the commands, hashes, file names and SQL from this brief. They must
   match "Sample data" exactly. Do not invent a hash, a file or a commit message.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). On opener pages
   `cChapter` already uses the one highlight. The page list names the highlight and the blue accent; where it names none, use none.
8. No logos: write a tool name by hand in a rough box. No text copied from a book.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages, and a last
    page "what an learned" that recaps the chapter's key ideas in 5 short lines.

Extra rules for this comic, because it shows many terminals and histories:

11. **Terminal lines.** The font is not monospace, so nothing lines up by spaces. At 38px a frame 1300px wide holds
    about 58 characters. Every terminal line in this brief fits that. Keep to about 10 lines per frame. You may drop
    a whole output line. Never reword one. Draw typed commands in `INK` with a `$ ` in front, and output in `GREY`,
    except the output line that matters.
12. **Status letters.** `git status -s` has two columns: left is staged, right is not staged. Draw them as two small cells
    next to the file name, not as spaces and letters.
13. **Commit graphs.** Draw circles and lines, never `*`, `|` and `\` characters. One look for all chapters: a commit is a
    circle about 50px wide with its 7-character hash (38px) under it and, if there is room, its message. The oldest commit is on the left, the newest on the right, joined by a line.
    A branch is a small rough box with its name and a short line to its commit. `HEAD` is written in the box of the current branch: `HEAD -> main`.
    A commit that no branch reaches any more is a `GREY` circle with a thin `GREY` outline.
14. **Straight quotes in code** (`'paid'`, not curly). Curly apostrophes are fine in captions and bubbles.
15. **Ticks and crosses.** Draw them with `curve` or `line`. The font may not have those characters.
16. Never draw a commit date. Never write "git hub" as two words on a page.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a frame, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data
(compare every hash and command with this brief, character by character).
Re-render until clean (usually two passes).

## Story

The company is a small homestay booking app in Hanoi. Guests book listings, and every booking is a row in the
`bookings` table. In the first comic, an built the warehouse and the reports, and the company agreed that
"revenue" means paid orders only. This comic looks at the same work from another side: the report queries are
files on an's laptop, called `revenue_final_v2.sql` and worse. When a number changes, nobody can say why. An needs Git.

It overlaps the first comic in time: the argument over paid and pending orders comes back here, as a merge conflict.
A reader who has not seen the first comic must still be able to follow every page.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. On almost every page. Learns each idea. She can already use a terminal. |
| tuan | engineer | Has used Git for years. Mentors an in chapters 1 and 2. From chapter 3 he works in the same repo and reviews her pull requests. |
| linh | founder | Not technical. Asks why a number changed. Opens an issue in chapter 3. Reads the release page in chapter 4. |
| hoa | marketing lead | Wants revenue to be paid orders. Page 2-09, the cast page and the last page. |
| bao | sales lead | Wants pending orders to be visible. Pages 2-09, 2-10 and 4-08, the cast page and the last page. |

The arc:

1. **Chapter 1, save points** (course stages 0 to 2). an's folder is full of `final_v2` files. She learns to save snapshots
   with a reason, to leave secrets out, and to read the history. Ends: linh asks why a number changed, and an can answer.
2. **Chapter 2, undo and branches** (stages 3 to 5). an makes mistakes and learns which undo fits. Then she tries ideas on
   branches, merges them, and meets her first conflict: hoa and bao want different revenue. Ends: one definition on `main`.
   an still works alone, on one laptop. Nobody else has the repo yet.
3. **Chapter 3, together on GitHub** (stages 6 and 7, and the start of 8). The repo goes to GitHub and tuan joins. A push is rejected, so
   they agree on pull requests. Ends: an can pause work, catch up with `main`, and merge through review.
4. **Chapter 4, clean, rescue, automate** (the rest of stage 8, and 9 to 11). an tidies commits, loses one and gets it back, hunts a bug, ships
   `v1.0.0`, and lets GitHub check every push. Ends: `main` is protected, and an sleeps well.
5. **Epilogue.** an sends a change to a public project through a fork. Then the end, with a pointer to the course.

Follow the course's order. One thing moves: the GitHub release (stage 11) is on the tag page (4-07), because a release is built on a tag.

## Sample data

All hashes, messages and local Git output below come from a real repo that was built for this comic with Git 2.55.
The course needs Git 2.34 or newer. The text on GitHub pages and the output of `gh` follow the course's examples and were not run live.
Where output contains a remote address, it is `https://github.com/our-team/booking-reports.git`.

**The repo.** Folder `~/booking-reports` on an's laptop. From chapter 3: private repo `our-team/booking-reports` on GitHub. Default branch `main`.
Setting an made once: `git config --global init.defaultBranch main` and `git config --global pull.rebase false`.

**Numbers for the same month** (as in the first comic): paid 1.20M, pending 0.15M, paid + pending 1.35M.

**Files.** `daily_bookings.sql`:

```sql
select date(created_at) as day, count(*) as total
from bookings
group by 1
```

`bookings_by_city.sql` (the `where` line is added on page 1-09):

```sql
select l.city, count(*) as total
from bookings b
join listings l on l.id = b.listing_id
where l.city <> 'test'
group by 1
```

`revenue.sql` in chapter 1 and at the start of chapter 2 (this gives 1.35M, because pending orders are not cancelled):

```sql
select sum(amount) as revenue
from orders
where status <> 'cancelled'
```

`revenue.sql` from page 2-10 on (this gives 1.20M): the last line is `where status = 'paid'`.

`pending_orders.sql`, from bao's branch on page 2-09 (this gives 0.15M):

```sql
select sum(amount) as pending
from orders
where status = 'pending'
```

`.gitignore`:

```
.env
*.log
exports/
notes.txt
```

`check.sh` adds up the cities in `targets.txt` (new-listing targets) and compares the sum with the `total` line. It prints `ok: 330 = 330` or
`bad: cities add up to 577, total says 567`, and it exits with 0 when good and 1 when bad.

**Commit ledger.** Every hash a page may show. "Lost" means no branch reaches it at the end.

| Hash | Message | Where, page |
| --- | --- | --- |
| `baf7fcd` | Add daily bookings query | main, first commit, 1-05 |
| `4c3612f` | Add city report | main |
| `7748107` | Add revenue query | main |
| `c4b3342` | Skip cancelled orders in revenue | main, 1-06, 1-08, 1-10 |
| `6f39ece` | Add gitignore | main, 1-07 |
| `99969b5` | Leave test listings out of city report | main, 1-09 |
| `fd5dc0b` | Add weekly bokings query (typo on purpose) | lost, replaced on 2-03 |
| `d9c35d1` | Add weekly bookings query | main, 2-03 |
| `ef277bb` | Experiment: guess revenue | lost, 2-04 |
| `e050e7d` | Experiment: guess again | lost, 2-04 |
| `4df5aca` | Show revenue in millions | main, 2-05 |
| `ec4c30f` | Add listings query | main, 2-05 |
| `06c1c34` | Add orders query | main, 2-05 |
| `5877417` | Revert "Show revenue in millions" | main, 2-05 |
| `4875343` | Add top listings report | branch add-top-listings, then main, 2-06 |
| `5205c4d` | Keep only the top 10 | branch add-top-listings, then main, 2-07 |
| `9b3317c` | Add cancel rate report | branch add-cancel-rate, 2-08 |
| `0185f56` | Explain the cancel rate | branch add-cancel-rate, 2-08 |
| `73221c7` | Say who the reports are for | main, 2-08 |
| `5c8e4a7` | Merge branch 'add-cancel-rate' | main, merge commit, parents 73221c7 and 0185f56, 2-08 |
| `df33ee7` | Count paid orders only | branch paid-only, then main, 2-09 |
| `18efafb` | Count pending orders too | branch with-pending, 2-09 |
| `9490ad0` | Merge branch 'with-pending' | main, merge commit, parents df33ee7 and 18efafb, 2-10 |
| `d45ef4b` | Add monthly bookings query | main, by tuan, 3-03 |
| `7b5d2a0` | Say who owns revenue | main, by tuan, 3-04 |
| `f865c67` | Add hosts query | main, by an, 3-04 |
| `3ea3abf` | Merge branch 'main' of https://github.com/our-team/booking-reports | main, merge commit, 3-04 |
| `ea5e7fb` | Add new guests report | branch add-new-guests, 3-05 |
| `98bf6f8` | Name the count column | branch add-new-guests, 3-06 |
| `b4b1139` | Add new guests report (#1) | main, squash of PR #1, 3-06 |
| `c9eb48a` | Add definitions page (#3) | main, squash of PR #3, 3-07 |
| `e8e08d4` | Add repeat guests report | branch add-repeat-guests, by tuan, 3-08 |
| `68c95af` | Sort repeat guests | branch add-repeat-guests, by tuan, 3-08 |
| `81f99ce` | Merge pull request #4 from our-team/add-repeat-guests | 3-08 only: what "merge commit" would give |
| `e66ffd1` | Add repeat guests report | 3-08 only: what "rebase" would give |
| `fe0ecba` | Sort repeat guests | 3-08 only: what "rebase" would give |
| `7606b60` | Add repeat guests report (#4) | main, squash of PR #4: what the team picks, 3-08 |
| `0c00b0b` | Add refunds report | branch add-refunds, before the rebase, 3-09 |
| `03144c3` | Say the reports are for everyone (#5) | main, 3-09 |
| `d45d110` | Show refunds by month | branch add-refunds, before the rebase, 3-10 |
| `ab62705` | Add refunds report | branch add-refunds, after the rebase, 3-10 |
| `96c446d` | Show refunds by month | branch add-refunds, after the rebase, 3-10 |
| `54509a0` | Add refunds report (#6) | main, 4-02 |
| `aa5840a` | wip | branch add-payouts, 4-02 |
| `5b96d80` | wip 2 | branch add-payouts, 4-02 |
| `2cbf4c4` | fix typo | branch add-payouts, 4-02 |
| `99ad9b8` | really done | branch add-payouts, 4-02 |
| `c0eada8` | Add host payouts report | branch add-payouts, after squashing, 4-02 and 4-04 |
| `4f7e976` | Rename the orders table | tuan's branch new-warehouse, 4-03 |
| `cccc99c` | Count each booking once per week | tuan's branch new-warehouse, 4-03 |
| `f6255c6` | Add migration notes | tuan's branch new-warehouse, 4-03 |
| `d83b176` | Count each booking once per week | branch fix-weekly, the copy, 4-03 |
| `7b17dce` | Count each booking once per week (#8) | main, 4-04 |
| `ea3c2b2` | Add host payouts report | branch add-payouts, after the rebase, 4-04 |
| `e6fe9e5` | Add host payouts report (#7) | main, 4-05 |
| `a4bb2b6` | Add season report | branch add-seasons, 4-05 |
| `aea8b2a` | Add hanoi target (#10) | main, 4-06, known good |
| `63c11cc` | Add dalat target (#18) | main, 4-06 |
| `4cc0f09` | Add vungtau target (#20) | main, 4-06 |
| `b1b24cd` | Add cantho target (#21) | main, 4-06, the bug |
| `caacbcc` | Add phuquoc target (#22) | main, 4-06 |
| `107eb8c` | Add camau target (#27) | main, 4-06, known bad |
| `4fad7a3` | Fix the target total (#28) | main, 4-07, tagged v1.0.0 |
| `0968c5f` | Sort hosts by listings | branch fix-hosts, 4-08 |
| `8e591c5` | Add CI workflow (#30) | main, 4-09 |
| `c5b6713` | Add hagiang target | branch add-hagiang, red check, 4-10 |
| `f7c29ce` | Fix the total | branch add-hagiang, green check, 4-10 |

**Issue and pull request numbers** (one shared counter): PR #1 new guests, issue #2 definitions, PR #3 closes #2, PR #4 repeat guests,
PR #5 readme, PR #6 refunds, PR #7 payouts, PR #8 weekly fix, PR #30 CI, PR #31 hagiang.

## Page list

48 pages. "HL" is the page's one violet highlight and "blue" its one blue accent.

### 0-01-cover.js

- Reader gets: this is a comic about Git and GitHub: a mess of file copies on one side, one tidy history on the other.
- Caption: no `cCaption`. Title by hand, about 130px: "git and github, drawn". Under it, about 54px, `GREY`: "how an stopped naming files final_v2".
- People: an, small, bottom centre, happy.
- Draw: left, a tilted pile of papers named `revenue.sql`, `revenue_v2.sql`, `revenue_final.sql`, `revenue_final_v2.sql`. A blue arrow to the right. Right, a tidy graph: five commit circles on a line, one branch that leaves and joins again, a box `main` on the last circle. HL: behind the title.
- Bubbles: none.

### 0-02-cast.js

- Reader gets: who the five people are and what each of the four chapters covers.
- Caption: "the same small homestay booking app in hanoi. this time, the story is about an's files."
- People: linh, tuan, an, hoa, bao in one row, `s` about 0.42, names 48px and roles 38px `GREY` under the feet: linh founder, tuan engineer, an analyst, hoa marketing, bao sales.
- Draw: the lower part of the page is a contents list with four lines at about 50px: "1  save points", "2  undo and branches", "3  together on github", "4  clean, rescue, automate". Keep the row of people in the upper half. HL: behind "1  save points".
- Bubbles:
  - an: "i have four files called revenue."
  - tuan: "you need git."

### 1-01-opener.js

- Reader gets: chapter 1 is about saving your work as snapshots you can go back to.
- Caption: `cChapter('chapter 1', 'save points', 'an, one folder, and too many copies of one file')`.
- People: an, small, thinking.
- Draw: three folder snapshots in a row like photos, joined by a line, each with one more sheet of paper inside than the last. Blue: a circle round the last one.
- Bubbles: none.

### 1-02-final-v2.js

- Reader gets: file copies named final_v2 do not tell you what changed, when or why.
- Caption: "linh asks one question about monday's number. an has four files and no answer."
- People: linh on the left, an on the right, unsure.
- Draw: a folder window with four files: `revenue.sql`, `revenue_v2.sql`, `revenue_final.sql`, `revenue_final_v2.sql`. Next to it, a sticky note: "monday: 1.35M?". HL: behind `revenue_final_v2.sql`.
- Bubbles:
  - linh: "which file made this number? and what changed since?"
  - an (think): "i changed something on friday. but what?"

### 1-03-git-github-gh.js

- Reader gets: Git is the history tool on your computer, GitHub is the website that hosts repos, and gh is GitHub's command-line tool.
- Caption: "tuan has a fix for that. first, three names that sound alike."
- People: tuan on the left, pointing up; an on the right.
- Draw: three rough boxes in a row. "git": "saves the history. runs on your laptop. works offline." "gh": "github's command-line tool. runs in your terminal." "github": "a website that hosts repos. runs on github.com." A bracket under the first two boxes, git and gh, says "your laptop". HL: behind the name "git".
- Bubbles:
  - tuan: "start with git. it needs no internet and no account."
  - an: "so github comes later?"

### 1-04-git-init.js

- Reader gets: git init turns a folder into a repo by adding a hidden .git folder, and git status tells you where you stand.
- Caption: "an starts a clean folder and makes it a repo. git watches, but nothing is saved yet."
- People: an, right, happy.
- Draw: a terminal frame with the lines below. Beside or under it, a folder with `daily_bookings.sql`, `bookings_by_city.sql`, `notes.txt`, and one dashed box `.git` marked "the history lives here". HL: behind "No commits yet".
  ```
  $ cd ~/booking-reports
  $ git init
  Initialized empty Git repository in
      /Users/an/booking-reports/.git/
  $ git status
  On branch main
  No commits yet
  Untracked files:
      bookings_by_city.sql
      daily_bookings.sql
      notes.txt
  ```
- Note: Git prints the "Initialized" message on one line. It is split in two here only to fit the frame. The four `revenue` files from page 1-02 stay in the old folder, so they do not appear here.
- Bubbles:
  - an: "untracked means git sees the file but does not follow it."

### 1-05-three-areas.js

- Reader gets: git add picks changes into the staging area, and git commit saves only what is staged as one snapshot.
- Caption: "a save has two steps: pick what goes in, then save it with a message."
- People: an, small, bottom left; tuan, small, bottom right.
- Draw: three tall boxes from left to right: "working tree" (sub: "your files"), "staging area" (sub: "picked for the next commit"), "repository" (sub: "saved commits"). Papers `bookings_by_city.sql` and `notes.txt` stay in the first. `daily_bookings.sql` moves to the second and ends in the third as the circle `baf7fcd`. Arrow one is labelled `git add daily_bookings.sql`, arrow two `git commit -m "Add daily bookings query"` (put the label on two lines). HL: behind "staging area". Blue: the second arrow.
- Bubbles:
  - an: "so the other two files stay out of this commit."
  - tuan: "yes. edit after add? add it again."

### 1-06-commit-message.js

- Reader gets: a good commit message has a short subject that says what changed and a body that says why.
- Caption: "three commits later, tuan reads an's messages. the best one says why."
- People: tuan on the left, happy; an on the right.
- Draw: left, a small crossed-out list titled "says nothing": `update`, `fix`, `wip`. Right, a big paper with the message below and hand notes: "subject: about 50 characters, starts like an order", "blank line", "body: why". HL: behind the subject.
  ```
  Skip cancelled orders in revenue

  The guest never pays for a cancelled order,
  so it is not revenue.
  ```
- Bubbles:
  - tuan: "in six months, this body will save you an hour."
  - an: "add, fix, remove. like giving an order."

### 1-07-gitignore.js

- Reader gets: .gitignore lists files Git should leave alone, such as passwords, logs and exports, and you commit that list too.
- Caption: "one file holds the warehouse password. it must never go into the history."
- People: an, right, unsure.
- Draw: left, `git status -s` before: `??` cells with `.env`, `export.log`, `exports/`, `notes.txt`. Middle, a paper `.gitignore` with its four lines `.env`, `*.log`, `exports/`, `notes.txt`. Right, `git status -s` after: only `??` `.gitignore`. Below, 38px `GREY`: "it only works on files git does not track yet." HL: behind `.env` on the paper.
- Bubbles:
  - an: "and if a password was already committed?"
  - an (think): "then change the password. the old commit still has it."

### 1-08-log.js

- Reader gets: git log lists every commit, newest first, and you can filter it by file or by word.
- Caption: "now the folder has a history. an asks it questions."
- People: an, left, happy.
- Draw: a terminal frame with the lines below. HL: behind the `c4b3342` line in the second result.
  ```
  $ git log --oneline
  6f39ece Add gitignore
  c4b3342 Skip cancelled orders in revenue
  7748107 Add revenue query
  4c3612f Add city report
  baf7fcd Add daily bookings query
  $ git log --oneline -- revenue.sql
  c4b3342 Skip cancelled orders in revenue
  7748107 Add revenue query
  $ git log --oneline --grep=city
  4c3612f Add city report
  ```
  To the right of the first list, a hand arrow from bottom to top: "newest on top".
- Bubbles:
  - an: "only two commits ever touched revenue.sql."

### 1-09-diff.js

- Reader gets: git diff shows the exact lines that changed, so you can stage the real fix and leave out a leftover test line.
- Caption: "two files changed. one edit is a fix, the other is a leftover from testing."
- People: an, bottom, thinking.
- Draw: two papers side by side. Left, `git diff bookings_by_city.sql`: context lines `join listings l on l.id = b.listing_id`, then `+where l.city <> 'test'`, then `group by 1`; a hand note "stage this" and `git add bookings_by_city.sql`. Right, `git diff daily_bookings.sql`: `from bookings`, `group by 1`, then `+limit 10`; note "leave this out". Under both, the status cells: `M` in the left cell for `bookings_by_city.sql`, `M` in the right cell for `daily_bookings.sql`, with headers "staged" and "not staged". Bottom line: `git diff --staged` "shows what the next commit will hold". HL: behind `+where l.city <> 'test'`.
- Note: the fix is committed as `99969b5`. Use a small size (38px) for the SQL and give each paper about 640px. Break the join line in two if you must.
- Bubbles:
  - an: "a plus is a new line. the limit 10 is my test."

### 1-10-blame.js

- Reader gets: git blame shows which commit last changed each line, and git show opens that commit with its reason.
- Caption: "linh asks again: why is revenue less than all orders? an asks the line itself."
- People: linh on the left; an on the right, happy.
- Draw: top, `$ git blame revenue.sql` as a small table with columns commit, author, line: `7748107` an `select sum(amount) as revenue`; `7748107` an `from orders`; `c4b3342` an `where status <> 'cancelled'`. A blue arrow from the third hash down to a paper titled `git show c4b3342`: "Skip cancelled orders in revenue", "The guest never pays for a cancelled order, so it is not revenue." HL: behind the third table row.
- Note: real blame output prints one more hash character and a date. The table leaves them out.
- Bubbles:
  - linh: "who took money out of my number?"
  - an: "me. and here is why."

### 1-11-what-an-learned.js

- Reader gets: the five ideas of chapter 1 in one place.
- Caption: "what an learned"
- People: an, waving, happy.
- Draw: five lines at about 48px, each with a small hand-drawn bullet: "git init: this folder now has a history", "git add picks, git commit saves", "a message says what and why", ".gitignore keeps secrets and junk out", "log, diff, blame and show answer questions". HL: behind the second line.
- Bubbles:
  - an: "i deleted the old folder, final_v2 and all."

### 2-01-opener.js

- Reader gets: chapter 2 is about undoing mistakes and trying ideas on a side lane.
- Caption: `cChapter('chapter 2', 'undo and branches', 'an makes mistakes, and makes them safely')`.
- People: an, small, thinking.
- Draw: a line of four commit circles. A second lane leaves the second circle and carries two circles of its own. A curved arrow goes backwards over the main lane. Blue: the backwards arrow.
- Bubbles: none.

### 2-02-restore.js

- Reader gets: git restore throws away an edit you have not staged, and git restore --staged takes a file out of the staging area but keeps the edit.
- Caption: "a bad edit in one file, and the wrong file staged. one command, two forms."
- People: an, bottom right.
- Draw: two rows. Row one: `revenue.sql` with the bad line `select sum(amunt) as revenue`, command `$ git restore revenue.sql`, then the clean line `select sum(amount) as revenue`; note "the edit is gone for good". Row two: status cells for `daily_bookings.sql`, `M` in the left cell, command `$ git restore --staged daily_bookings.sql`, then `M` in the right cell; note "the edit stays in the file". HL: behind "gone for good".
- Bubbles:
  - an: "git status even prints the right command as a hint."

### 2-03-amend.js

- Reader gets: git commit --amend replaces your last commit with a corrected one, and the hash changes because it is a new commit.
- Caption: "an commits, then sees a typo and a file she forgot. she redoes the last commit."
- People: an, left; tuan, right.
- Draw: a graph row "before": `99969b5` then `fd5dc0b` "Add weekly bokings query" (circle the typo by hand). The commands `$ git add README.md` and `$ git commit --amend -m "Add weekly bookings query"`. A graph row "after": `99969b5` then `d9c35d1` "Add weekly bookings query" with "+ README.md", and `fd5dc0b` as a grey circle to the side. HL: behind `d9c35d1`.
- Bubbles:
  - an: "a new hash? i only fixed my last commit."
  - tuan: "amend makes a new commit. only do it before you share."

### 2-04-reset.js

- Reader gets: git reset moves the branch back; soft keeps the changes staged, mixed keeps them unstaged, hard deletes them from your files.
- Caption: "two commits of guessing went nowhere. an moves main back by two."
- People: an, bottom left; tuan, bottom right.
- Draw: a graph: `d9c35d1`, `ef277bb` "Experiment: guess revenue", `e050e7d` "Experiment: guess again" (the last two grey), a box `main` that moves from the last circle back to `d9c35d1` (blue arrow). The command `$ git reset --hard HEAD~2`. Under it, a table of three rows, "what happens to guess.sql": `--soft` "stays, staged"; `--mixed` (the default) "stays, not staged"; `--hard` "gone from the folder". HL: behind the `--hard` row.
- Bubbles:
  - an: "HEAD~2 means two commits back."
  - tuan: "run git status first. hard also wipes edits you never committed."

### 2-05-revert.js

- Reader gets: git revert undoes one old commit by adding a new commit that does the opposite, so nothing else is lost.
- Caption: "linh's report says revenue is 1. the bad commit has two good ones on top of it."
- People: linh, left, unsure; an, right.
- Draw: a small report paper: "revenue: 1". A graph: `4df5aca` "Show revenue in millions", `ec4c30f`, `06c1c34`, then the new `5877417` "Revert "Show revenue in millions"". The command `$ git revert --no-edit 4df5aca`. A curved blue arrow from the new commit back to the bad one, labelled "does the opposite". A second report paper: "revenue: 1.35M". HL: behind `5877417`.
- Note: the bad commit used `round(sum(amount) / 1000000)`, and 1.35 rounds to 1. You may write that line in grey.
- Bubbles:
  - linh: "one? we earned one?"
  - an: "revert only adds a commit. so it is safe after sharing, too."

### 2-06-branch.js

- Reader gets: a branch is only a movable label on a commit, and new commits move the label of the branch you are on.
- Caption: "an wants to try a new report without touching main. she makes a branch."
- People: an, right, happy.
- Draw: the command `$ git switch -c add-top-listings` with the output `Switched to a new branch 'add-top-listings'`. A graph: `5877417` with the box `main`, then `4875343` "Add top listings report" with the box `HEAD -> add-top-listings`. Two folder doodles: "on add-top-listings": `top_listings.sql` is there; "on main" (`git switch main`): the file is not there, with the note "not deleted, it lives on the branch". HL: behind the box `HEAD -> add-top-listings`.
- Bubbles:
  - an: "not a copy of the folder. just a label that moves."

### 2-07-fast-forward.js

- Reader gets: if main has not moved, merging a branch just slides the main label forward, with no extra commit.
- Caption: "the report works. main has not moved, so the merge is only a slide."
- People: an, left.
- Draw: "before": `5877417` (box `main`), `4875343`, `5205c4d` (box `add-top-listings`). The commands and output below. "after": the same three circles, both boxes on `5205c4d`, and a blue arrow that shows `main` sliding. HL: behind "Fast-forward".
  ```
  $ git switch main
  $ git merge add-top-listings
  Updating 5877417..5205c4d
  Fast-forward
  ```
- Bubbles:
  - an: "i stand on main, then i merge the branch in."

### 2-08-merge-commit.js

- Reader gets: if both branches have new commits, Git joins them with a merge commit that has two parents.
- Caption: "this time main moved too. it cannot slide, so git ties the two lines together."
- People: tuan, left; an, right.
- Draw: a graph with two lanes: `5205c4d`, then the top lane (main) `73221c7` "Say who the reports are for", the bottom lane (add-cancel-rate) `9b3317c` "Add cancel rate report" and `0185f56` "Explain the cancel rate", both joining in `5c8e4a7` "Merge branch 'add-cancel-rate'" with the box `main`. The command `$ git merge add-cancel-rate`. Below, the cleanup: `$ git branch -d add-cancel-rate`, note "deletes the label, not the work". HL: behind `5c8e4a7`.
- Bubbles:
  - an: "different files, so git needed no help."
  - tuan: "small d is safe. it refuses if the work is not merged."

### 2-09-conflict.js

- Reader gets: a merge conflict happens when two branches changed the same line in different ways, and Git asks a person to choose.
- Caption: "hoa and bao each asked for a change to revenue. an made one branch for each."
- People: hoa, left; an, middle, unsure; bao, right. `s` about 0.5.
- Draw: the commands `$ git merge paid-only` (small note "slides forward") and `$ git merge with-pending`, then `CONFLICT (content): Merge conflict in revenue.sql`. An editor frame `revenue.sql` with the lines below. Hand notes at the side: "main, where an stands" at the top half, "the branch coming in" at the bottom half. HL: behind the `=======` line.
  ```
  select sum(amount) as revenue
  from orders
  <<<<<<< HEAD
  where status = 'paid'
  =======
  where status in ('paid', 'pending')
  >>>>>>> with-pending
  ```
- Bubbles:
  - hoa: "revenue is paid orders."
  - bao: "i need to see pending ones."
  - an (think): "git can't decide this. people must."

### 2-10-resolve.js

- Reader gets: to resolve a conflict you edit the file, remove the three markers, git add it and commit.
- Caption: "they agree: revenue is paid orders. pending gets a report of its own."
- People: an, left, happy; bao, right, happy.
- Draw: three numbered steps. 1, "edit": the paper `revenue.sql` with the clean three lines, last line `where status = 'paid'`, note "no markers left". 2, `$ git add revenue.sql`. 3, `$ git commit --no-edit` with the output `[main 9490ad0] Merge branch 'with-pending'`. To the side, two result papers: `revenue.sql` 1.20M and `pending_orders.sql` 0.15M. At the bottom in `GREY`: "lost? git merge --abort puts everything back." HL: behind 1.20M.
- Bubbles:
  - bao: "0.15M pending. that is all i wanted."
  - an: "nothing was broken. git just asked a question."

### 2-11-what-an-learned.js

- Reader gets: which undo fits which mistake, and what branches and merges do.
- Caption: "what an learned"
- People: an, waving, happy.
- Draw: a small table titled "where is the mistake?" with four rows: "in a file, not staged" `git restore <file>`; "staged by mistake" `git restore --staged <file>`; "last commit, not shared" `git commit --amend` or `git reset`; "already shared" `git revert <hash>`. Under it, one line: "a branch is a label. a conflict is a question." HL: behind the row "already shared".
- Bubbles:
  - an: "all of this lives on one laptop. that worries me."

### 3-01-opener.js

- Reader gets: chapter 3 is about sharing one repo with other people through GitHub.
- Caption: `cChapter('chapter 3', 'together on github', 'tuan joins the repo, and two people edit at once')`.
- People: an on the left, tuan on the right, both small.
- Draw: a box "github" at the top centre with a short commit line inside. A laptop by an and a laptop by tuan, each with the same commit line. Arrows up and down between each laptop and the box. Blue: one of the arrows.
- Bubbles: none.

### 3-02-first-push.js

- Reader gets: a remote is a shared copy of the repo, origin is its nickname, and git push sends your commits there.
- Caption: "an gives the repo a second home: a private repo on github."
- People: an, left, happy; tuan, right.
- Draw: a terminal frame with the lines below. Beside or under it, a laptop and a box "github: our-team/booking-reports (private)", with a blue arrow from laptop to box labelled "push". HL: behind the last output line.
  ```
  $ gh repo create our-team/booking-reports --private
  $ git remote add origin \
      https://github.com/our-team/booking-reports.git
  $ git push -u origin main
   * [new branch]      main -> main
  branch 'main' set up to track 'origin/main'.
  ```
- Bubbles:
  - an: "origin is only a nickname for that long address."
  - tuan: "now i can clone it."

### 3-03-fetch-and-pull.js

- Reader gets: git fetch only updates origin/main, your note of where GitHub is, and git pull also merges it into your branch.
- Caption: "tuan pushed a commit in the morning. an's laptop does not know until it asks."
- People: an, right.
- Draw: a graph: `9490ad0` with the box `main`, `d45ef4b` "Add monthly bookings query" with the box `origin/main`. Two rows with a command on the left and an effect on the right: `$ git fetch` "moves origin/main. your files do not change."; `$ git pull` "fetch, then merge. main moves too." Between them, `$ git status -sb` with its output `## main...origin/main [behind 1]`. HL: behind `[behind 1]`. Blue: the arrow that shows `main` moving to `d45ef4b` after the pull.
- Bubbles:
  - an: "fetch to look first. pull to have the work now."

### 3-04-rejected-push.js

- Reader gets: a push is rejected when GitHub has commits you lack, and the fix is to pull, then push again.
- Caption: "both commit in the same hour. tuan pushes first. then an tries."
- People: an, left, unsure; tuan, right.
- Draw: a terminal frame with the lines below. Under it, a small graph: `d45ef4b` forks into `7b5d2a0` (label "tuan") and `f865c67` (label "an"), and both join in `3ea3abf`. HL: behind `! [rejected]`.
  ```
  $ git push
   ! [rejected]        main -> main (fetch first)
  $ git pull
  Merge made by the 'ort' strategy.
  $ git push
     7b5d2a0..3ea3abf  main -> main
  ```
- Bubbles:
  - an: "red text! did i lose my commit?"
  - tuan: "no. pull, then push. never force it, that deletes mine."

### 3-05-pull-request.js

- Reader gets: a pull request asks to merge your branch into main and gives the team one page to look at it first.
- Caption: "they agree on a rule: nobody pushes to main. every change starts as a request."
- People: an, right, happy.
- Draw: a terminal frame with the lines below. Under it, a browser frame, title `our-team/booking-reports/pull/1`: headline "Add new guests report #1", then `main` with an arrow coming from `add-new-guests`, and three tab names: "conversation", "checks", "files changed". HL: behind "Add new guests report #1".
  ```
  $ git switch main
  $ git pull
  $ git switch -c add-new-guests
  $ git push -u origin add-new-guests
  $ gh pr create --title "Add new guests report" \
      --body "Counts new users per day."
  ```
  Between `git switch -c` and `git push`, write in grey: "(write new_guests.sql, add, commit)".
- Bubbles:
  - an: "it is a question: may this branch join main?"

### 3-06-review-and-merge.js

- Reader gets: a reviewer comments on the lines, the author pushes another commit to the same branch, and after approval the work is merged.
- Caption: "tuan reads the change and asks for one thing. an answers with a commit."
- People: tuan, left; an, right.
- Draw: a browser frame "files changed" with `new_guests.sql`: `+select date(created_at) as day, count(*)`, `+from users`, `+group by 1`. A comment card on the first line: "tuan: please name the count column". Under it, the new line `count(*) as new_guests` with the commit `98bf6f8` "Name the count column", then a stamp "approved". At the bottom: `$ gh pr merge add-new-guests --squash --delete-branch` and `b4b1139 Add new guests report (#1)` on `main`. HL: behind the comment card text.
- Bubbles:
  - tuan: "one small thing, then it is good."
  - an: "i pushed a commit. the pull request updated by itself."

### 3-07-close-an-issue.js

- Reader gets: an issue is a note about work to do, and writing "Closes #2" in a pull request closes the issue when it merges into main.
- Caption: "linh cannot write sql. but she can write down what she needs."
- People: linh, left, happy; an, right.
- Draw: left, an issue card: "#2  What does pending mean?", "opened by linh", stamp "open". Middle, a pull request card: "#3  Add definitions page", body `Closes #2`. A blue arrow from the pull request to the issue. Right, the issue card again with the stamp "closed". Under them, the paper `DEFINITIONS.md`: "revenue: the sum of paid orders." "pending: ordered, not paid yet." HL: behind `Closes #2`.
- Bubbles:
  - linh: "so i open an issue instead of a chat message?"
  - an: "yes. and it closes itself when the work lands."

### 3-08-three-merge-buttons.js

- Reader gets: GitHub can merge a pull request in three ways, which leave the same files but a different history on main.
- Caption: "tuan's pull request #4 has two commits. the green button has three choices."
- People: an, bottom left; tuan, bottom right. `s` about 0.5.
- Draw: three rows, each with a name, a small graph and one note. All start from `b4b1139`, `c9eb48a` on main.
  "create a merge commit": the branch `e8e08d4`, `68c95af` leaves from `b4b1139` and joins main after `c9eb48a` in `81f99ce`. Note: "keeps every commit, and a loop".
  "squash and merge": `b4b1139`, `c9eb48a`, `7606b60` "Add repeat guests report (#4)". Note: "one commit per pull request".
  "rebase and merge": `b4b1139`, `c9eb48a`, `e66ffd1`, `fe0ecba`. Note: "a straight line, copies with new hashes".
  HL: behind "squash and merge".
- Bubbles:
  - an: "which one is right?"
  - tuan: "ask your team. we squash: one request, one commit."

### 3-09-stash.js

- Reader gets: git stash puts half-done edits on a shelf so you can switch branches, and git stash pop brings them back.
- Caption: "an is halfway through a report when tuan needs a quick fix on another branch."
- People: tuan, left; an, right.
- Draw: a wooden shelf with one box on it, labelled `stash@{0}: WIP on add-refunds: 0c00b0b` (second line: `Add refunds report`). Around it, four numbered steps: 1 `$ git stash` "the folder is clean"; 2 `$ git switch main` "branch, fix, pull request #5"; 3 `$ git switch add-refunds`; 4 `$ git stash pop` "the edit is back". Bottom, `GREY`: "a brand new file stays behind. add -u to take it too." HL: behind the box label.
- Bubbles:
  - tuan: "can you fix the readme now?"
  - an: "one minute. i'll put this on the shelf."

### 3-10-rebase.js

- Reader gets: git rebase main replays your commits on top of the newest main, which gives a straight line and new hashes.
- Caption: "while an worked, main moved. she moves her two commits on top of it."
- People: an, right.
- Draw: "before": `7606b60` forks into `03144c3` (box `main`) and `0c00b0b`, `d45d110` (box `add-refunds`). The commands `$ git switch add-refunds`, `$ git rebase main`. "after": `7606b60`, `03144c3` (box `main`), `ab62705`, `96c446d` (box `add-refunds`) in one line, with the old `0c00b0b`, `d45d110` as grey circles above. HL: behind the two new hashes. Blue: the arrow from the old pair to the new pair.
- Bubbles:
  - an: "same changes, new parent, so new hashes."
  - an (think): "main did not move. only my branch did."

### 3-11-what-an-learned.js

- Reader gets: the five ideas of chapter 3 in one place.
- Caption: "what an learned"
- People: an and tuan, both waving, happy.
- Draw: five lines at about 48px: "origin is the shared copy", "fetch looks, pull also merges", "rejected? pull, then push", "branch, pull request, review, merge", "stash pauses work, rebase catches up with main". HL: behind the fourth line.
- Bubbles:
  - tuan: "now let's clean up how you commit."

### 4-01-opener.js

- Reader gets: chapter 4 is about a clean history, getting lost work back, and letting GitHub do the checks.
- Caption: `cChapter('chapter 4', 'clean, rescue, automate', 'the repo is busy now. an needs sharper tools.')`.
- People: an, small, happy.
- Draw: a toolbox with four labelled tools sticking out: "rebase -i", "reflog", "bisect", "actions". Blue: a circle round "reflog".
- Bubbles: none.

### 4-02-squash.js

- Reader gets: interactive rebase melts several messy commits into one clean commit before anyone reviews them.
- Caption: "four commits, one idea. nobody needs to read "wip"."
- People: an, right.
- Draw: left, "before": `aa5840a` wip, `5b96d80` wip 2, `2cbf4c4` fix typo, `99ad9b8` really done. Middle, an editor frame, opened by `$ git rebase -i HEAD~4`, with the lines below; note "oldest on top" and "fixup melts into the line above". Right or under it, "after": one circle `c0eada8` "Add host payouts report". HL: behind the word `reword`. Blue: the arrow from before to after.
  ```
  reword aa5840a wip
  fixup 5b96d80 wip 2
  fixup 2cbf4c4 fix typo
  fixup 99ad9b8 really done
  ```
- Note: the lines start as `pick`; an changed the first words. Newer Git versions write `# wip` with a `#` before each message; leave the `#` out. Git then asks for the new message.
- Bubbles:
  - an: "same files at the end. one commit to read."

### 4-03-cherry-pick.js

- Reader gets: git cherry-pick copies one commit onto the branch you are on, without the commits around it.
- Caption: "tuan's branch is not ready. but one of its three commits fixes a bug an has today."
- People: an, left; tuan, right.
- Draw: two lanes that both fork from `54509a0`. The top lane `new-warehouse`: `4f7e976` "Rename the orders table", `cccc99c` "Count each booking once per week", `f6255c6` "Add migration notes". The bottom lane `fix-weekly`: `d83b176` "Count each booking once per week". A blue arrow from `cccc99c` down to `d83b176`, labelled "copy". The commands `$ git switch -c fix-weekly main` and `$ git cherry-pick -x cccc99c`. Note: "-x writes down where it came from". HL: behind `cccc99c`.
- Bubbles:
  - an: "i want this one, not the other two."
  - tuan: "it is a copy. mine stays where it is."

### 4-04-golden-rule.js

- Reader gets: never rewrite commits that others already pulled; on your own pushed branch, use git push --force-with-lease.
- Caption: "an rebased a branch she had already pushed. now her copy and github disagree."
- People: an, left, unsure; tuan, right.
- Draw: top, "github" with `c0eada8` and "laptop" with `ea3c2b2`, both "Add host payouts report", with a not-equal sign between them. A table of three rows, "may i rewrite it?": "only on my laptop" "yes"; "pushed, but only i use the branch" "yes, then `git push --force-with-lease`"; "main, or a branch others use" "no. use `git revert`". HL: behind the last row.
- Note: `--force-with-lease` refuses if somebody else pushed since your last fetch. Plain `--force` does not check.
- Bubbles:
  - an: "nobody else uses add-payouts. so i may."
  - tuan: "with lease. it stops if somebody pushed in between."

### 4-05-reflog.js

- Reader gets: a commit lost by a reset is still listed in git reflog, and a new branch on its hash brings it back.
- Caption: "one wrong reset, and a whole report is gone from the log."
- People: an, left, unsure; tuan, right, happy.
- Draw: a terminal frame with the lines below. Under it, a graph: `e6fe9e5` (box `add-seasons`) and the grey circle `a4bb2b6` "Add season report" that gets a new box `rescue` (blue arrow). HL: behind the `a4bb2b6` line.
  ```
  $ git reset --hard HEAD~1
  HEAD is now at e6fe9e5 Add host payouts report (#7)
  $ git reflog
  e6fe9e5 HEAD@{0}: reset: moving to HEAD~1
  a4bb2b6 HEAD@{1}: commit: Add season report
  $ git branch rescue a4bb2b6
  ```
- Bubbles:
  - an: "two hours of work!"
  - tuan: "you committed it, so git still has it. name it first."
- Note: the reflog is only on this laptop and never holds edits that were not committed. Put that in one grey line at the bottom.

### 4-06-bisect.js

- Reader gets: git bisect finds the commit that broke something by testing the middle one and dropping half each time.
- Caption: "the city targets no longer add up. eighteen commits, and one of them is guilty."
- People: an, right.
- Draw: a row of 18 small circles. The first is labelled "#10 good", the last "#27 bad". Four numbered test marks on circles: 1 on #18 "ok: 330 = 330"; 2 on #22 "bad: 504, total says 494"; 3 on #20 "ok: 437 = 437"; 4 on #21 "bad: 462, total says 452". The commands `$ git bisect start`, `$ git bisect bad`, `$ git bisect good aea8b2a`, then "run `./check.sh`, mark good or bad, repeat". The result: `b1b24cd Add cantho target (#21)`, "the first bad commit". Last: `$ git bisect reset`, "always finish with this". HL: behind the result. Blue: a circle round #21.
- Note: the circles are commits #10 to #27 in order. The test texts are shortened from `bad: cities add up to 504, total says 494`.
- Bubbles:
  - an: "four tests instead of eighteen."

### 4-07-tag-and-release.js

- Reader gets: a tag is a name that stays on one commit, and a GitHub release is a page built on that tag.
- Caption: "the bug is fixed. an gives this exact version a name that never moves."
- People: linh, left, happy; an, right.
- Draw: left, a graph: `107eb8c`, `4fad7a3` "Fix the target total (#28)" with two boxes: `main` and a tag shape `v1.0.0`. The commands below. Right or under it, a browser frame titled `releases/tag/v1.0.0`: "v1.0.0", "what's changed", "Add new guests report #1", "Add definitions page #3", "and more". Note: "git push alone does not send tags". HL: behind the tag shape.
  ```
  $ git tag -a v1.0.0 -m "First release"
  $ git push origin v1.0.0
  $ gh release create v1.0.0 --title "v1.0.0" \
      --generate-notes --verify-tag
  ```
- Bubbles:
  - linh: "so v1.0.0 is what i showed the investors?"
  - an: "always. main moves on, the tag stays."

### 4-08-worktree.js

- Reader gets: git worktree gives you a second folder with another branch, so half-done work stays where it is.
- Caption: "an is halfway through a report. bao presents in ten minutes and needs a fix."
- People: bao, left, unsure; an, right, calm.
- Draw: one box "one history (.git)" at the top with two folders under it: `~/booking-reports` on `add-ratings` with `ratings.sql` "half done", and `~/fix-hosts` on `fix-hosts` with `hosts.sql` "fix here". The commands `$ git worktree add -b fix-hosts ../fix-hosts main` and, after the merge, `$ git worktree remove ../fix-hosts`. A small card in a corner, "short names an set up": `git st` = `git status -sb`, `git lg` = `git log --oneline --graph --all`. HL: behind the folder name `~/fix-hosts`.
- Note: the aliases come from `git config --global alias.st "status -sb"`. The card may break the long command into two lines.
- Bubbles:
  - bao: "the hosts list is not sorted!"
  - an: "second folder, second branch. my draft stays open."

### 4-09-actions.js

- Reader gets: a workflow file in .github/workflows makes GitHub run your check on every push and every pull request.
- Caption: "an is tired of running check.sh by hand. github can run it on every push."
- People: an, bottom right, happy.
- Draw: an editor frame titled `.github/workflows/ci.yml` with the lines below, indented as shown (two spaces per level; indent by x position, not by spaces). Hand notes: at `on:` "when", at `runs-on:` "a fresh machine", at `uses:` "copies the repo there", at `run:` "exit code 0 passes". Small, to the side: "push" with a blue arrow to a runner box and then a drawn tick. HL: behind `./check.sh`.
  ```yaml
  name: CI
  on: [push, pull_request]
  jobs:
    check:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v7
        - name: Check reports
          run: |
            test -f README.md
            ./check.sh
  ```
- Bubbles:
  - an: "the script that found my bug now runs before every merge."

### 4-10-protected-main.js

- Reader gets: rules on main can require a pull request, an approval and a passing check, so a red check blocks the merge.
- Caption: "a week later an forgets to update the total. main does not let her in."
- People: an, left; tuan, right.
- Draw: a gate in front of a road called `main`. On the gate, a sign "protect-main" with: "pull request required", "1 approval", "check must pass", "no force push". In front of the gate, a card "#31 Add hagiang target": first with a drawn cross and `bad: cities add up to 600, total says 577` (commit `c5b6713`), then with a drawn tick and `ok: 600 = 600` (commit `f7c29ce` "Fix the total"). At the bottom, 38px `GREY`: "private repos need a paid plan for these rules. public repos get them free." HL: behind "check must pass".
- Note: the company's repo is private and on a paid plan (GitHub Team). The required check is called `check`, the job name in the file on page 4-09, not `CI`. The author of a pull request cannot approve it, so tuan approves.
- Bubbles:
  - an: "blocked. and for once, i'm glad."
  - tuan: "fix the total, push, and i'll approve."

### 4-11-what-an-learned.js

- Reader gets: the five ideas of chapter 4 in one place.
- Caption: "what an learned"
- People: an, waving, happy; linh, small, happy.
- Draw: five lines at about 48px: "squash your own mess before you share it", "never rewrite what others pulled", "committed work can be found: git reflog", "bisect finds the commit that broke it", "github checks every push, and guards main". HL: behind the third line.
- Bubbles:
  - linh: "why did the number change?"
  - an: "let me show you the commit."

### 5-01-fork.js

- Reader gets: a fork is your own copy of someone else's repo on GitHub, and a pull request from it offers your change back.
- Caption: "epilogue: an finds a typo in a public project. she may not push there. so she forks it."
- People: an, bottom left, happy; tuan, bottom right.
- Draw: a triangle of three boxes. Top right: "the original", `marks-mentorships/learn_terminal`, label `upstream`. Top left: "an's fork", `an/learn_terminal`, label `origin`. Bottom: "an's laptop". Arrows: original to fork "fork"; fork to laptop "clone"; laptop to fork "push"; fork to original "pull request" (blue); original to laptop "fetch upstream". The commands, small: `$ gh repo fork marks-mentorships/learn_terminal --clone`, `$ cd learn_terminal && git switch -c fix-typo`, a grey note "(fix the typo, add, commit)", `$ git push -u origin fix-typo`, `$ gh pr create --fill`. HL: behind "an's fork".
- Bubbles:
  - an: "same steps as at work. branch, push, pull request."
  - tuan: "one small fix. the best first contribution."

### 5-02-the-end.js

- Reader gets: the story is over, and the course where you can practise every command in it.
- Caption: no `cCaption` at the top. "the end" by hand at 130px, y about 520. Below the people, two captions: "commit small, say why, and ask before you merge" (size 56) and "practise every command from this comic in the free course:" (size 44, `GREY`), then on its own line `github.com/marks-mentorships/learn_git_github` (about 48px).
- People: linh, tuan, an, hoa and bao in one row, all waving and happy, `s` about 0.5, names under the feet.
- Draw: nothing else. HL: behind the course address.
- Bubbles: none.
