# Comic brief: "learn the terminal, drawn"

A 48-page comic for the course "Learn the terminal". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. Every command and
every output below was run on a Mac or comes from the course. Copy them exactly, do not improvise.

## Files

- Page scripts: `comics/terminal/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/terminal/src/2-03-cp-and-mv.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/terminal/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/terminal/images/2-03-cp-and-mv.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
cd /Users/minhpham/projects/Mark-Mentorships-Hub/.run/wt/comic-terminal
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/terminal/src/2-*.js
```

  The npm packages are already installed in this worktree's `tools/`. Do not run npm again.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output.
- `person(x, gy, {s, pose, mood, look})`: pose `rest`, `wave`, `think` or `point` (with `to:[x,y]`),
  mood `happy`, `neutral` or `unsure`, look `-1` or `1`.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper,
declare it inside your page with a name nobody else uses. Browser globals clash too: never declare
`top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a big terminal
   window, `s` 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, error messages and anything a
   terminal prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to
   52px, terminal text 38 to 46px.
6. Real data on screens and papers. The commands, file names, rows and output must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show a terminal:

11. The prompt is a plain `$ ` in front of what the person types, as in the course. Lines without `$`
    are what the terminal prints. Only pages 1-02 and 1-03 draw the full prompt (`an@MacBook ~ %`).
12. The handwriting font is not monospaced. For output with columns (`ls -la`, `uniq -c`, tables),
    place each column with its own `text()` call at a fixed x. Do not line columns up with spaces.
13. At 38px a line of 68 characters is about 1100px wide; keep a terminal line under 75 characters.
    Never wrap a command where this brief shows one line.
    Break long output only where this brief breaks it.
14. Characters `| ~ $ * ^ & > < # @ \` all draw well. Draw ticks and crosses with `curve`/`line`, and
    tree lines with `line`, not with special characters.
15. In JS strings, escape backslashes and the inner quotes of commands. Then compare the PNG with
    this brief character by character: one wrong quote or space makes a command false.
16. Commands use straight quotes (`'` and `"`). Bubbles and captions may use `\u2019`.
17. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for an.
18. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** After the four chapters of the analytics stack comic, when the company has grown and hoa and
bao have joined. an can now explain the whole stack on a whiteboard. But the tools in it are started,
fixed and checked from a terminal, and an has only ever used windows and clicks. tuan hands over the
project folder and says: open a terminal.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Uses a Mac (shell: zsh). Learns every idea on the page. |
| tuan | engineer | Built the app, hands over the project folder. The calm guide. Short, dry sentences. |
| linh | founder | Asks the business question: which city books the most? Not technical. |
| hoa | marketing lead | Has a Windows laptop, so hoa shows the WSL (Ubuntu, bash) side. |
| bao | sales lead | One short part: wants the same count every morning. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *find your way around* (course stages 0 and 1). an opens a terminal for the first time, learns to
   move through folders, and finds the bookings file.
2. *files and answers* (stages 2 and 3). The file is found, so an organises it, reads it, searches it,
   and answers linh's question with one line of small commands joined by pipes.
3. *make the shell yours* (stages 4 and 5). bao wants that answer every morning, so the line becomes a
   script, and then a command an can type from any folder.
4. *tools and keys* (stages 6 and 7). The work must leave an's laptop. an and hoa install tools, make
   an SSH key, and an opens a first pull request on GitHub.

Epilogue: hoa asks where a file is, and now an is the one who says "open a terminal".

## Sample data

tuan already keeps this project in git and on GitHub, as `your-name/homestay`. The folder an gets is a
clone of it, so it is a git repo from page one.

Everything is in the folder `homestay` in an's home folder: `/Users/an/homestay`, also written
`~/homestay`. The bookings reuse the first comic's row 44: user 5 books listing 2 on 2020-01-04.

### Block A: the folder tree at the start of chapters 1 and 2

```
homestay
  .git                   (hidden folder, git's history)
  .handover.txt          (hidden)
  README.txt
  server.log
  exports
    load1.tmp
    load2.tmp
    2020
      bookings.csv
  sheets
    old
      city_sheet.csv
```

At the start of chapter 3 the two `.tmp` files are gone (2-04) and there is a new folder:
`reports/2020/` with `bookings.csv` (a copy) and `todo.md`
(two lines: `rank the cities` and `check the log`). In chapter 3 an adds
`scripts/daily_report.sh` inside `homestay`, and `~/tools/daily-report` in the home folder.
Chapter 4 starts with all of that in place.

### Block B: `ls` in `~/homestay` (chapters 1 and 2)

```
$ ls
README.txt   exports   server.log   sheets
```

### Block C: `ls -la` in `~/homestay` (chapter 1)

```
total 24
drwxr-xr-x   8 an  staff  256 Jan  6 10:00 .
drwxr-xr-x  20 an  staff  640 Jan  6 10:00 ..
drwxr-xr-x  12 an  staff  384 Jan  6 10:00 .git
-rw-r--r--   1 an  staff   72 Jan  6 10:00 .handover.txt
-rw-r--r--   1 an  staff   74 Jan  6 10:00 README.txt
drwxr-xr-x   5 an  staff  160 Jan  6 10:00 exports
-rw-r--r--   1 an  staff  419 Jan  6 10:00 server.log
drwxr-xr-x   3 an  staff   96 Jan  6 10:00 sheets
```

### Block D: the two text files

`README.txt`:

```
hi an. this folder is yours now.
the bookings are in exports/2020.
- tuan
```

`.handover.txt`:

```
the old city sheet is somewhere in here.
it has typos. do not trust it.
```

### Block E: `bookings.csv` (a sample: 1 header line and 10 bookings, 11 lines)

```
id,user_id,listing_id,city,created_at
43,12,8,Saigon,2020-01-04
44,5,2,Hanoi,2020-01-04
45,7,2,Hanoi,2020-01-04
46,3,6,Hue,2020-01-04
47,9,8,Saigon,2020-01-05
48,21,2,Hanoi,2020-01-05
49,14,5,Hanoi,2020-01-05
50,2,6,Hue,2020-01-05
51,18,9,Saigon,2020-01-05
52,30,2,Hanoi,2020-01-05
```

By city: Hanoi 5, Saigon 3, Hue 2. Total 10.

### Block F: `server.log` (8 lines, 3 of them ERROR)

```
2020-01-04 09:00:00 INFO health check ok, no error found
2020-01-04 09:12:31 INFO user 12 booked listing 8
2020-01-04 09:40:07 ERROR payment failed for user 7
2020-01-04 10:05:52 INFO user 5 booked listing 2
2020-01-04 10:18:20 ERROR database connection refused
2020-01-04 10:19:02 INFO database connection ok
2020-01-04 11:33:45 ERROR payment failed for user 9
2020-01-04 12:00:00 INFO health check ok, no error found
```

`grep -c ERROR server.log` prints 3. `grep -ci error server.log` prints 5 (it also counts the two
"no error found" lines).

### Block G: the answer (an is in `~/homestay/reports/2020`)

```
$ cut -d, -f4 bookings.csv | tail -n +2 | sort | uniq -c | sort -rn
   5 Hanoi
   3 Saigon
   2 Hue
```

### Block H: `~/homestay/scripts/daily_report.sh` (3 lines, 113 bytes)

```
#!/usr/bin/env bash
cd ~/homestay/exports/2020
cut -d, -f4 bookings.csv | tail -n +2 | sort | uniq -c | sort -rn
```

### Block I: the lines an adds to `~/.zshrc`, in this order

```
# hello from an
alias ll='ls -la'
export CITY=Hanoi
export PATH="$HOME/tools:$PATH"
```

Page 3-07 adds line 1, 3-08 line 2, 3-09 line 3, 3-10 line 4.

### Block J: names on GitHub

`your-name` stands for the reader's own GitHub account, as in the course. The repo is
`your-name/homestay`. an's email is `an@example.com`. The public key is always drawn shortened:
`ssh-ed25519 AAAAC3...  an@example.com`. Never draw the inside of the private key.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about the terminal: a person, a text window and a blinking prompt.
- **Caption:** no `cCaption`. Title by hand, about 120px: "the terminal," and "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), pose `point` at the window, mood happy.
- **Draw:** one big terminal window (`frame`, title `homestay`) in the upper half with three lines: `$ pwd`, `/Users/an/homestay`, `$ ` and a solid block as the cursor. Behind it, a few overlapping plain windows and folders in grey, as the clicking world an leaves behind.
- **Accent:** violet behind the last `$ ` and cursor. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. a new thing to learn."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "uses a mac"; tuan / engineer / "built the app"; linh / founder / "asks questions"; hoa / marketing lead / "uses windows"; bao / sales lead / "wants it daily".
- **Draw:** below the row, a contents box with four lines: "1  find your way around", "2  files and answers", "3  make the shell yours", "4  tools and keys".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "i can draw our whole stack. now i have to run it."
  - tuan: "then you need a terminal."

### Chapter 1: find your way around (stages 0 and 1)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about opening a terminal and moving around your computer by typing.
- **Caption:** `cChapter('chapter 1', 'find your way around', 'an opens a terminal for the first time')`.
- **People:** none.
- **Draw:** the visible part of block A as a simple folder tree: `homestay`, then `exports` and `sheets`, then `2020` and `old`, with a file `?` under `2020`. A dotted path runs from `homestay` to the `?`.
- **Accent:** no extra violet. The dotted path may be blue.
- **Bubbles:** none.

#### `1-02-terminal-and-shell.js`

- **Reader gets:** the terminal is the window, and the shell is the program inside it that reads and runs what you type.
- **Caption:** "tuan hands over the project. it lives in a folder, and the tools for it live in a terminal."
- **People:** tuan (left, happy), an (right, `think`, unsure).
- **Draw:** a terminal window with one line, the full prompt `an@MacBook ~ % ` and a cursor. Three labels with lines to the parts: the frame: "terminal: the window"; the inside: "shell: the program that runs your commands"; the prompt text: "prompt: ready, type something". On the prompt, small grey notes: `an` "who", `MacBook` "which computer", `~` "which folder".
- **Accent:** violet behind the prompt. No blue.
- **Bubbles:**
  - tuan: "the window is the screen. the shell is the brain behind it."
  - an: "so where do i click?"

#### `1-03-mac-or-windows.js`

- **Reader gets:** a Mac already has a terminal with zsh, and Windows gets a real Linux terminal with bash by installing WSL.
- **Caption:** "an has a mac. hoa has windows. both end up with almost the same shell."
- **People:** an (left, happy), hoa (right, happy).
- **Draw:** two columns. Left, headed "mac": steps "cmd + space", "type Terminal", "press enter", then a small terminal with one typed line `an@MacBook ~ % echo $SHELL` and the answer `/bin/zsh`. Right, headed "windows": steps "open PowerShell as administrator", `wsl --install`, "restart, then open Ubuntu", then a small terminal with one typed line `hoa@DESKTOP-4F2K:~$ echo $SHELL` and the answer `/bin/bash`. Grey note under the right column: "WSL = a real Linux inside windows".
- **Accent:** violet behind `wsl --install`. No blue.
- **Bubbles:**
  - an: "mine says zsh."
  - hoa: "mine says bash. close cousins, tuan says."

#### `1-04-first-command.js`

- **Reader gets:** you type a command after the prompt, press enter, and the shell prints the answer; no answer usually means it worked.
- **Caption:** "an types a first command, and presses enter."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a large terminal: `$ echo hello` then `hello`, then `$ ` with a cursor. Labels: at `$`: "the prompt. do not type it"; at `echo`: "the command"; at the first `hello`: "what to print"; at the second `hello`: "the answer". Beside the window a big keycap "enter". Grey note: "your prompt may end in %. from here on we write it as $".
- **Accent:** violet behind the printed `hello`. Blue arrow from the enter key to the printed line.
- **Bubbles:**
  - an: "it answered me!"
  - tuan: "many commands print nothing when they work. silence is good news."

#### `1-05-pwd-and-ls.js`

- **Reader gets:** the terminal always stands in one folder; pwd says which one, and ls says what is in it.
- **Caption:** "the terminal always stands inside one folder. two commands tell you about it."
- **People:** an (`point` at the window).
- **Draw:** a terminal with `$ pwd` / `/Users/an/homestay`, then block B. Next to it, the folder `homestay` drawn as an open box holding two files (`README.txt`, `server.log`) and two folders (`exports`, `sheets`). Labels: `pwd` "where am i?", `ls` "what is here?".
- **Accent:** violet behind `/Users/an/homestay`. No blue.
- **Bubbles:**
  - an: "it is my file window, but in words."

#### `1-06-cd.js`

- **Reader gets:** cd moves you into a folder, cd .. moves one folder up, and cd alone takes you home.
- **Caption:** "cd means: go there."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** left, a terminal: `$ cd exports`, `$ pwd`, `/Users/an/homestay/exports`, `$ cd ..`, `$ pwd`, `/Users/an/homestay`. Right, a ladder of three boxes from high to low: `/Users/an` (label "home, also written ~"), `homestay`, `exports`. An arrow down from `homestay` to `exports` labelled `cd exports`; an arrow up from `exports` to `homestay` labelled `cd ..`. Below both: "lost? type `cd` and you are home."
- **Accent:** violet behind `cd ..` in the terminal. The up arrow is blue.
- **Bubbles:**
  - an: "two dots go up one folder."
  - tuan: "and plain cd always takes you home."

#### `1-07-two-kinds-of-paths.js`

- **Reader gets:** an absolute path starts at / and works from anywhere, while a relative path starts from the folder you are in.
- **Caption:** "a path is an address. there are two ways to write it."
- **People:** an (left, `think`, unsure), tuan (right, happy).
- **Draw:** two boxes. Box 1, "absolute: the full address": `/Users/an/homestay/README.txt`, grey note "starts with / . works from anywhere". Box 2, "relative: directions from here": `README.txt`, grey note "works only from ~/homestay". Below, a terminal where an stands in `exports`: `$ cd ~/homestay/exports`, `$ cat README.txt`, `cat: README.txt: No such file or directory` (hand-drawn cross beside it), `$ cat ../README.txt` (hand-drawn tick beside it; do not draw its output). Grey note: "cat prints a file".
- **Accent:** violet behind `../README.txt`. No blue.
- **Bubbles:**
  - an: "the file is there. why can't it find it?"
  - tuan: "you moved. so the directions changed."

#### `1-08-hidden-files.js`

- **Reader gets:** a name that starts with a dot is hidden from ls, and ls -la shows it along with the details of every file.
- **Caption:** "some files hide. their names start with a dot."
- **People:** an (happy).
- **Draw:** two terminals, one above the other. The first shows block B in full. The second shows `$ ls -la` and block C in full (8 rows plus `total 24`; use fixed columns, 38px; keep an small at the bottom, `s` 0.5). Label the first letter of the `exports` row: "d = a folder" and of the `README.txt` row "- = a file". Grey note on the side: "you will meet more: .zshrc  .ssh".
- **Accent:** violet behind the `.handover.txt` row. No blue.
- **Bubbles:**
  - an: "hidden is not secret. just out of the way."

#### `1-09-keys-that-save-typing.js`

- **Reader gets:** a few keys do most of the typing for you: tab completes names, up arrow repeats, ctrl + r searches your old commands.
- **Caption:** "an stops typing everything by hand."
- **People:** an (`wave`, happy).
- **Draw:** a terminal showing tab at work: `$ cat .ha`, an arrow labelled "tab", then `$ cat .handover.txt` and the two lines of `.handover.txt` from block D. Below, six drawn keycaps, each with one line: "tab" finishes a name; "up arrow" brings back the last command; "ctrl + r" searches old commands; "ctrl + a" jumps to the start of the line; "ctrl + e" jumps to the end; "ctrl + w" deletes one word.
- **Accent:** violet behind the "tab" keycap. Blue arrow from `.ha` to `.handover.txt`.
- **Bubbles:**
  - an: "three letters and tab. done."

#### `1-10-found-it.js`

- **Reader gets:** when you are lost, always run the same loop: where am i, what is here, what does it say, go deeper.
- **Caption:** "linh asks where the bookings file is. an runs the same four steps you can run anywhere."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** a tall terminal in four numbered steps, label on the left of each: "1 where am i?" `$ pwd` / `/Users/an/homestay`; "2 what is here?" `$ ls` / `README.txt   exports   server.log   sheets`; "3 what does it say?" `$ cat README.txt` and the three lines of `README.txt` from block D; "4 go deeper" `$ cd exports/2020`, `$ ls`, `bookings.csv`.
- **Accent:** violet behind the final `bookings.csv`. No blue.
- **Bubbles:**
  - linh: "do you have the bookings file?"
  - an: "found it. without one click."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "the terminal is the window, the shell runs your commands"; "pwd: where am i?  ls: what is here?  cd: go there"; "a path from / works anywhere, other paths start here"; "names that start with a dot are hidden: ls -la"; "lost? pwd, ls -la, cat, cd".
- **Accent:** violet behind "lost?". No blue.
- **Bubbles:**
  - an (`think:true`): "i have the file. now, what is in it?"

### Chapter 2: files and answers (stages 2 and 3)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about working with files and turning a file into an answer.
- **Caption:** `cChapter('chapter 2', 'files and answers', 'which city books the most?')`.
- **People:** none.
- **Draw:** a sheet of paper `bookings.csv` with the header and the first three rows of block E, an arrow through three small empty boxes joined by `|` bars, and a card with "Hanoi  5".
- **Accent:** no extra violet. The last arrow may be blue.
- **Bubbles:** none.

#### `2-02-mkdir-and-touch.js`

- **Reader gets:** mkdir makes folders, -p makes the missing ones on the way, and touch makes an empty file.
- **Caption:** "linh has a question. first an makes a place to work."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** a terminal, an stands in `~/homestay`: `$ mkdir reports/2020`, `mkdir: reports: No such file or directory`, `$ mkdir -p reports/2020`, `$ touch reports/2020/notes.md`. Next to it the result as a tree: `reports`, `2020`, `notes.md` (grey note "empty file"). Label at `-p`: "make the missing folders too".
- **Accent:** violet behind `-p`. No blue.
- **Bubbles:**
  - linh: "which city books the most?"
  - an: "give me a folder and a minute."

#### `2-03-cp-and-mv.js`

- **Reader gets:** cp leaves the original and makes a second file, while mv moves or renames the one file you have.
- **Caption:** "cp copies. mv moves, and moving to a new name is how you rename."
- **People:** an (happy).
- **Draw:** two before-and-after strips. Strip 1, headed `$ cp exports/2020/bookings.csv reports/2020/`: before, `bookings.csv` in `exports/2020`; after, one in each folder. Strip 2, headed `$ mv reports/2020/notes.md reports/2020/todo.md`: before, `notes.md`; after, `notes.md` crossed out and `todo.md`. Under both, in grey: "what you have goes first. where it goes comes second."
- **Accent:** violet behind the new copy in `reports/2020`. No blue.
- **Bubbles:**
  - an: "now i can work on a copy. tuan's file stays safe."

#### `2-04-rm-has-no-undo.js`

- **Reader gets:** rm deletes for good with no trash can, so look with ls before you delete with a wildcard.
- **Caption:** "rm deletes a file. there is no trash can and no undo."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** a terminal with two numbered steps. "1 look first": `$ ls exports/*.tmp` / `exports/load1.tmp` / `exports/load2.tmp`. "2 then delete": `$ rm exports/*.tmp`. Beside it the files of `exports`: `load1.tmp` and `load2.tmp` crossed out, the folder `2020` untouched. Label at the star: "* means anything". Small box: "not sure? `rm -i` asks first".
- **Accent:** violet behind `ls exports/*.tmp`. Blue circle around the `*` in the `rm` line.
- **Bubbles:**
  - tuan: "always run ls with the same pattern first."
  - an: "two old files. nothing else. ok, delete."

#### `2-05-four-ways-to-read.js`

- **Reader gets:** cat prints a whole file, less scrolls a long one, head shows the start and tail shows the end.
- **Caption:** "four commands read a file. pick by its size."
- **People:** an (`point` at the papers).
- **Draw:** a 2 x 2 grid of small papers with the part each command shows inked and the rest grey: `cat` "all of it, short files"; `less` "one screen at a time, press q to leave"; `head` "the first 10 lines"; `tail` "the last 10 lines". Below, a terminal (an is in `reports/2020`): `$ head -n 3 bookings.csv` and the first three lines of block E, then `$ tail -n 1 bookings.csv` / `52,30,2,Hanoi,2020-01-05`.
- **Accent:** violet behind the row `44,5,2,Hanoi,2020-01-04`. No blue.
- **Bubbles:**
  - an: "row 44! user 5 booked listing 2. i know that one."

#### `2-06-one-arrow-or-two.js`

- **Reader gets:** > writes output into a file and erases what was there, >> adds to the end.
- **Caption:** "an arrow sends the answer into a file. one arrow replaces, two arrows add."
- **People:** an (unsure), tuan (neutral).
- **Draw:** two rows, each a command, an arrow, and the paper `todo.md` after it. The file starts as one line, `rank the cities`. Row 1: `$ echo "check the log" >> todo.md`, paper with `rank the cities` and `check the log` (tick). Row 2, starting again from `rank the cities`: `$ echo "check the log" > todo.md`, paper with only `check the log`, and `rank the cities` falling off the page in grey (cross). Label row 1 "add to the end", row 2 "erase, then write".
- **Accent:** violet behind the `>>`. No blue.
- **Bubbles:**
  - an: "one arrow ate my first line."
  - tuan: "want to keep it? use two."

#### `2-07-grep.js`

- **Reader gets:** grep prints only the lines of a file that contain a word, so three errors stand out of a whole log.
- **Caption:** "grep reads a file and prints only the lines with your word."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** the paper `server.log` with all 8 lines of block F at 38px, the three ERROR lines in ink and the rest in grey (stack paper, terminal and people from top to bottom, `s` 0.5). An arrow to a terminal: `$ grep ERROR server.log` and the three ERROR lines, then `$ grep -c ERROR server.log` / `3`. Small box with flags: "-c count", "-i ignore upper and lower case", "-n show line numbers".
- **Accent:** violet behind the word `ERROR` in the command. No blue.
- **Bubbles:**
  - tuan: "did anything break that day?"
  - an: "three errors. two are failed payments."

#### `2-08-find.js`

- **Reader gets:** find looks for files by name in a folder and everything under it, while grep looks inside files.
- **Caption:** "grep looks inside files. find looks for the file itself."
- **People:** an (`think`, happy).
- **Draw:** left, the tree of `homestay` with `sheets`, `old`, `city_sheet.csv`. Right, a terminal, an stands in `~/homestay`: `$ find . -name "city*"` / `./sheets/old/city_sheet.csv`. Label the parts: `.` "start here", `-name` "match the name", `"city*"` "starts with city. keep the quotes". Below, the content of that file as a small table: city, amount; Hanoi, 12.5; Hanio, 12,5; Hanoi, 12.5.
- **Accent:** violet behind the found path. Blue circle around `Hanio`.
- **Bubbles:**
  - an: "the sheet with the Hanio typo. good, not using that one."

#### `2-09-the-pipe.js`

- **Reader gets:** a pipe feeds the output of one command into the next, so small commands add up.
- **Caption:** "each command does one small job. the pipe | joins them."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** a factory line: box `grep ERROR server.log`, a drawn pipe with `|` on it, box `wc -l`, and the output `3`. Above the pipe, the three ERROR lines travel as three small paper strips (write only `ERROR` on each). Below, the same as one line in a terminal: `$ grep ERROR server.log | wc -l` / `3`. Grey note: "wc -l counts lines".
- **Accent:** violet behind the `|` in the terminal line. No blue.
- **Bubbles:**
  - tuan: "the left side's answer becomes the right side's question."
  - an: "so i can build my own command?"

#### `2-10-linh-gets-her-answer.js`

- **Reader gets:** cut, tail, sort and uniq joined by pipes turn ten bookings into a ranked count per city.
- **Caption:** "an builds the answer one pipe at a time."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** five small boxes in a row or two rows, each with its command and a sample of its output. 1 `cut -d, -f4 bookings.csv`: "city, Saigon, Hanoi, Hanoi, Hue ..." note "only column 4"; 2 `tail -n +2`: "Saigon, Hanoi, Hanoi, Hue ..." note "drop the header"; 3 `sort`: "Hanoi x5, Hue x2, Saigon x3" drawn as a stack of names, note "equal names together"; 4 `uniq -c`: 5 Hanoi, 2 Hue, 3 Saigon, note "count each group"; 5 `sort -rn`: 5 Hanoi, 3 Saigon, 2 Hue, note "biggest first". Under them a wide terminal with block G in full (38px), then the people small at the bottom, `s` 0.5.
- **Accent:** violet behind `5 Hanoi` in the terminal. No blue.
- **Bubbles:**
  - linh: "so, which city books the most?"
  - an: "hanoi. five of the ten in this sample."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "cp keeps the original, mv does not"; "rm has no undo: run ls first"; "> replaces, >> adds"; "grep looks inside files, find looks for files"; "pipes join small commands. sort before uniq".
- **Accent:** violet behind "pipes". No blue.
- **Bubbles:**
  - an (`think:true`): "that line was long. i don't want to type it every day."

### Chapter 3: make the shell yours (stages 4 and 5)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about turning a long line into a command of your own, and keeping your settings.
- **Caption:** `cChapter('chapter 3', 'make the shell yours', 'one long line becomes one short word')`.
- **People:** none.
- **Draw:** a long wavy strip of paper with the pipeline of block G written small (38px), an arrow, and one keycap-like box with `daily-report`.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `3-02-a-script.js`

- **Reader gets:** a script is a text file full of commands, and a new one is not allowed to run yet.
- **Caption:** "bao wants the city count every morning. an saves the commands in a file."
- **People:** bao (left, happy), an (right, unsure).
- **Draw:** an editor window titled `daily_report.sh` with the three lines of block H. Label line 1: "which program reads this file". Below, a terminal, an stands in `~/homestay/scripts`: `$ ./daily_report.sh` / `zsh: permission denied: ./daily_report.sh`. Grey note: "a script = a text file full of commands".
- **Accent:** violet behind `permission denied`. No blue.
- **Bubbles:**
  - bao: "sales needs this every morning."
  - an: "denied? it is my own file!"

#### `3-03-who-may-do-what.js`

- **Reader gets:** each file says who may read, write and run it, and here nobody has the x that means run.
- **Caption:** "every file has rules: who may read it, change it, or run it."
- **People:** tuan (`point` at the boxes), an (`think`).
- **Draw:** a terminal line: `$ ls -l daily_report.sh` / `-rw-r--r--  1 an  staff  113 Jan  6 10:00 daily_report.sh`. Below it, the first column blown up as ten boxes: `-` (grey, "a file"), `r w -` under "owner (you)", `r - -` under "group", `r - -` under "others". A key: "r read", "w write", "x run", "- not allowed".
- **Accent:** violet behind the owner's third box (the `-` where an `x` is missing). No blue.
- **Bubbles:**
  - tuan: "no x anywhere. so nobody may run it."
  - an: "a safety catch."

#### `3-04-chmod.js`

- **Reader gets:** chmod +x switches on the right to run a file, and ./ means the file in this folder.
- **Caption:** "chmod +x turns the switch on."
- **People:** an (`wave`, happy).
- **Draw:** two rows of the ten boxes: before `-rw-r--r--`, after `-rwxr-xr-x`, joined by an arrow labelled `chmod +x daily_report.sh`. Below, a terminal: `$ chmod +x daily_report.sh`, `$ ./daily_report.sh`, then `5 Hanoi`, `3 Saigon`, `2 Hue`. Label at `./`: "the file in this folder". Small grey box: "you will also see chmod 755. same result here: 7 = rwx, 5 = r-x".
- **Accent:** violet behind the owner's new `x`. No blue.
- **Bubbles:**
  - an: "it runs! bao gets the count with one line."

#### `3-05-path.js`

- **Reader gets:** the shell finds a program by looking through the folders listed in PATH, in order; command not found means it is in none of them.
- **Caption:** "an copies the script to a tools folder and types its name. the shell looks for it."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** a terminal: `$ mkdir ~/tools`, `$ cp daily_report.sh ~/tools/daily-report`, `$ daily-report`, `zsh: command not found: daily-report`. Below, the search as a row of folder boxes joined by arrows, headed `$ echo $PATH`: `/usr/local/bin`, `/usr/bin`, `/bin`, `/usr/sbin`, `/sbin`, each with a small "no". Apart from the row, not connected: the box `~/tools` with `daily-report` inside. Grey note: "which ls prints /bin/ls: the first match wins".
- **Accent:** violet behind the lonely `~/tools` box. No blue.
- **Bubbles:**
  - an: "but it exists. i just made it."
  - tuan: "the shell only looks in the folders on its list."

#### `3-06-stop-that.js`

- **Reader gets:** ctrl + c stops the command in front of you, and kill with a PID stops one from another window.
- **Caption:** "a command does not come back. an learns to stop things."
- **People:** an (unsure), tuan (neutral).
- **Draw:** two terminals side by side. Window 1: `$ sleep 300` and an empty line with no prompt, grey note "waits 300 seconds, no prompt". Window 2: `$ pgrep sleep` / `5120`, `$ kill 5120`. Arrow from window 2 to window 1 labelled "please stop". Above them a big keycap pair "ctrl + c" with "first thing to try, in the same window". Grey notes: "5120 is the PID, the process number"; "last resort: kill -9 5120"; "only stop what you started".
- **Accent:** violet behind "ctrl + c". The arrow between the windows is blue.
- **Bubbles:**
  - an: "is it broken, or just busy?"
  - tuan: "on a mac it is control, not cmd. cmd + c copies."

#### `3-07-the-settings-file.js`

- **Reader gets:** the shell reads one settings file every time a window opens, and you back it up before you touch it.
- **Caption:** "when a window opens, the shell reads one hidden file first."
- **People:** tuan (left), an (right, happy).
- **Draw:** left, a timeline of three pictures: "open a window", the paper `~/.zshrc` with "the shell runs every line", "the prompt appears". Right or below, a terminal in two numbered steps. "1 back up": `$ cp ~/.zshrc ~/.zshrc.bak`. "2 add a line": `$ echo '# hello from an' >> ~/.zshrc`. Small box: "mac, zsh: ~/.zshrc" and "windows WSL, bash: ~/.bashrc". Grey note: "no file yet on a mac? touch ~/.zshrc".
- **Accent:** violet behind the `cp` line. Blue circle around `>>`.
- **Bubbles:**
  - tuan: "backup first. one arrow here would erase the whole file."
  - an: "two arrows. i remember."

#### `3-08-alias.js`

- **Reader gets:** an alias is a short nickname for a longer command, and it stays only if you save it in the settings file.
- **Caption:** "an types ls -la forty times a day. so an gives it a nickname."
- **People:** an (`wave`, happy).
- **Draw:** the paper `~/.zshrc` with lines 1 and 2 of block I. An arrow "open a new window" to a terminal: `$ alias ll` / `ll='ls -la'`, `$ ll`, then a few grey scribble lines for the listing. Under it: "you type ll. the shell runs ls -la." Grey note: "no spaces around =".
- **Accent:** violet behind `alias ll='ls -la'` on the paper. No blue.
- **Bubbles:**
  - an: "two letters instead of six keys."

#### `3-09-export.js`

- **Reader gets:** a plain variable stays inside your shell, and export shares it with the programs you start.
- **Caption:** "a variable is a named box. export lets other programs see inside."
- **People:** tuan (left), an (right, `think`).
- **Draw:** two rows. Row 1, "before": terminal `$ CITY=Hanoi`, `$ sh -c 'echo "child sees: $CITY"'`, `child sees:`; beside it a box "your shell" holding `CITY = Hanoi` and a box "a program" that is empty. Row 2, "after": `$ export CITY`, the same `sh -c` command, `child sees: Hanoi`; the program box now holds `CITY = Hanoi`, with an arrow from shell to program. At the bottom, the line an saves in `~/.zshrc`: `export CITY=Hanoi`. Grey note: "tools read settings and API keys this way. never share a file with a real key in it."
- **Accent:** violet behind the word `export` in row 2. The arrow between the boxes is blue.
- **Bubbles:**
  - an: "so without export, the script sees nothing?"
  - tuan: "right. it is your box until you share it."

#### `3-10-a-command-of-my-own.js`

- **Reader gets:** adding a folder to PATH in the settings file makes your own command work, and source makes an open window read the file again.
- **Caption:** "an adds the tools folder to PATH, for good."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** the paper `~/.zshrc` with all four lines of block I. Label the parts of line 4: `$HOME/tools` "look here first", `:$PATH` "then everywhere you looked before. never forget this part". Below, a terminal: `$ source ~/.zshrc`, `$ which daily-report`, `/Users/an/tools/daily-report`, `$ daily-report`, `5 Hanoi`, `3 Saigon`, `2 Hue`. Label at `source`: "read the file again, in this window".
- **Accent:** violet behind the last typed `daily-report`. No blue.
- **Bubbles:**
  - bao: "you just typed one word?"
  - an: "one word, from any folder."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "a script needs an x to run: chmod +x"; "command not found: not in any PATH folder"; "ctrl + c stops the command in front of you"; "alias, export and PATH lines live in ~/.zshrc or ~/.bashrc"; "back it up first. source reads it again".
- **Accent:** violet behind "back it up first". No blue.
- **Bubbles:**
  - an (`think:true`): "it works on my laptop. only on my laptop."

### Chapter 4: tools and keys (stages 6 and 7)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about installing tools and connecting your computer safely to GitHub.
- **Caption:** `cChapter('chapter 4', 'tools and keys', 'the work leaves an\u2019s laptop')`.
- **People:** none.
- **Draw:** left, a laptop with `homestay` on its screen; right, a browser window titled `github.com`; between them an arrow with a drawn key on it. Under the laptop, a small open toolbox with rough tags `brew`, `uv`, `gh`.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `4-02-package-managers.js`

- **Reader gets:** a package manager is an app store for the terminal: Homebrew on a Mac, apt on Ubuntu.
- **Caption:** "an app store for the terminal is called a package manager."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** two terminals. Left "mac: Homebrew": `$ brew install tree jq`. Right "windows WSL: apt": `$ sudo apt update`, `$ sudo apt install -y tree jq`. Label `sudo`: "run as administrator. asks for your password"; label `apt update`: "refresh the list first". Below, what the tool gives: `$ tree sheets` drawn as a tree: `sheets`, `old`, `city_sheet.csv`. Grey notes: "tree draws folders", "jq reads JSON".
- **Accent:** violet behind the word `install` in the `brew` line. No blue.
- **Bubbles:**
  - hoa: "i typed my password and nothing showed up."
  - an: "that is normal. type it and press enter."

#### `4-03-the-optional-shelf.js`

- **Reader gets:** nicer tools exist for later, and all of them are optional.
- **Caption:** "there is a shelf of nice extras. an takes one, not all."
- **People:** tuan (neutral), an (`think`, happy).
- **Draw:** a rough two-row shelf with six hand-lettered boxes, each with one grey line: `Oh My Zsh` "themes for the prompt (mac)"; `zoxide` "a cd that remembers folders"; `eza` "a clearer ls"; `lazygit` "git with a screen"; `lzop` "very fast compression"; `iTerm2` "another window, same shell (mac)". Sign on the shelf: "all optional". Small warning box: "Oh My Zsh replaces ~/.zshrc. back up first."
- **Accent:** violet behind "all optional". Blue circle around the `zoxide` box.
- **Bubbles:**
  - tuan: "learn the plain commands first. they work on every computer."
  - an: "just zoxide, then."

#### `4-04-code-dot.js`

- **Reader gets:** code . opens the folder you are standing in inside VS Code.
- **Caption:** "for bigger edits, open the whole folder in an editor."
- **People:** an (`wave`, happy).
- **Draw:** a terminal, an stands in `~/homestay`: `$ code .`, label at the dot "this folder". An arrow to an editor window titled `homestay` (write "VS Code" in a rough tag): a file list on the left (`exports`, `reports`, `scripts`, `sheets`, `README.txt`, `server.log`) and the three lines of block H open on the right (draw the last line cut off by the pane edge after `sort |`, ending in `...`). Two small notes: "mac: cmd + shift + p, then: Shell Command: Install 'code' command in PATH"; "windows: install VS Code on windows, plus its WSL extension".
- **Accent:** violet behind `code .`. The arrow is blue.
- **Bubbles:**
  - an: "the dot means here. same dot as before."

#### `4-05-two-file-systems.js`

- **Reader gets:** with WSL there are two sets of files, and projects belong in the Ubuntu home folder because it is much faster there.
- **Caption:** "hoa has two sets of files on one laptop. only one is fast from ubuntu."
- **People:** hoa (left, unsure), tuan (right, neutral).
- **Draw:** one laptop outline split in two. Left half "windows files": `C:\Users\hoa\Downloads`, and "seen from ubuntu:" `/mnt/c/Users/hoa/Downloads`, tag "slow from ubuntu". Right half "ubuntu files": `~/projects`, tag "fast". Below, a terminal: `$ mkdir -p ~/projects`, `$ cp /mnt/c/Users/hoa/Downloads/ads.csv ~/projects/`. Grey note: "explorer.exe . opens this folder in windows".
- **Accent:** violet behind the right half's `~/projects`. Blue arrow from `Downloads` to `~/projects`.
- **Bubbles:**
  - hoa: "git takes forever in my Downloads folder."
  - tuan: "keep projects in your ubuntu home. always."

#### `4-06-uv.js`

- **Reader gets:** uv installs Python and gives each project its own private set of libraries.
- **Caption:** "the data tools run on python. uv sets it up without a mess."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a terminal with three commands, each with a label: `$ uv python install` "gets python for you, no sudo"; `$ uv venv` "a private folder of libraries for this project"; `$ uv pip install requests` "adds a library to it". Beside it, two project boxes, each with its own small box `.venv` inside, not touching each other. At the bottom, a warning box with `curl -LsSf https://astral.sh/uv/install.sh | sh` and the note "this runs a script from the internet. only from the tool's official site."
- **Accent:** violet behind `uv venv`. No blue.
- **Bubbles:**
  - an: "that curl line has a pipe in it. i can read it now!"
  - tuan: "good. read before you paste."

#### `4-07-git-config.js`

- **Reader gets:** git stamps each saved snapshot with your name and email, and you set them once.
- **Caption:** "git keeps the history of a project. first it needs to know who you are."
- **People:** an (happy).
- **Draw:** a terminal: `$ git config --global user.name "An"` and `$ git config --global user.email "an@example.com"`. Label at `--global`: "for every project on this computer". An arrow to the paper `~/.gitconfig`: `[user]`, `name = An`, `email = an@example.com` (last two indented). Then a commit card: "Add daily report", stamped "An, an@example.com", grey note "a commit = one saved snapshot".
- **Accent:** violet behind the stamp on the commit card. No blue.
- **Bubbles:**
  - an: "every snapshot has my name on it."

#### `4-08-a-pair-of-keys.js`

- **Reader gets:** an SSH key is two files: a public half you may share, and a private half that never leaves your computer.
- **Caption:** "github does not take your password for git. it takes a key, and a key is two files."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a terminal line `$ ssh-keygen -t ed25519 -C "an@example.com"`. Below, two big cards. Card 1: a drawn padlock, `id_ed25519.pub`, "public: share it", and the text `ssh-ed25519 AAAAC3...  an@example.com`. Card 2: a drawn key inside a rough safe, `id_ed25519`, "private: never share it, never show it". Grey notes: "both live in ~/.ssh"; "already have a key? answer n to overwrite".
- **Accent:** violet behind "never share it". No blue.
- **Bubbles:**
  - tuan: "hand out the padlock. keep the key."
  - an: "only the file that ends in .pub."

#### `4-09-github-knows-me.js`

- **Reader gets:** you paste the public key into GitHub once, test it with ssh -T, and git stops asking who you are.
- **Caption:** "an gives github the padlock, then knocks on the door."
- **People:** an (`wave`, happy).
- **Draw:** three numbered steps. "1 copy": terminal `$ pbcopy < ~/.ssh/id_ed25519.pub`, grey note "windows WSL: clip.exe < ~/.ssh/id_ed25519.pub". "2 paste": browser window `github.com/settings/keys` with a form: Title `MacBook`, Key `ssh-ed25519 AAAAC3...`, button "Add SSH key". "3 test": terminal `$ ssh -T git@github.com`, then the output broken over two lines exactly like this: `Hi your-name! You've successfully authenticated,` / `but GitHub does not provide shell access.` Grey note: "the first time it asks if you trust github.com. compare the fingerprint with github's docs, then type yes."
- **Accent:** violet behind `successfully authenticated`. Blue arrow from step 1 to the Key field.
- **Bubbles:**
  - an: "that last part sounds bad, but it means it worked."

#### `4-10-first-pull-request.js`

- **Reader gets:** gh does GitHub jobs from the terminal, so a branch, a push and one command open a pull request.
- **Caption:** "git keeps the history. gh talks to github. together they share an's work."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a small box at the top: `$ gh auth login` "once: log in with the browser". Grey note: "the folder is already a git repo. tuan set it up". Then a terminal, an stands in `~/homestay`, with six lines: `$ git switch -c add-report`, `$ git add .`, `$ git commit -m "Add daily report"`, `$ git push -u origin add-report`, `$ gh pr create --fill`, and the output `https://github.com/your-name/homestay/pull/12`. Labels on the right, one per command: "new branch", "pick all your changes", "save a snapshot", "send it to github", "ask for a review". Beside or below it, the picture: a line `main`, a branch `add-report` with one dot, and an arrow back to `main` labelled "pull request #12".
- **Accent:** violet behind `gh pr create --fill`. The arrow back to `main` is blue.
- **Bubbles:**
  - an: "please look at my change."
  - tuan: "number 12. looks good. merging it."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "brew on a mac, apt on ubuntu"; "on WSL, keep projects in ~, not in /mnt/c"; "uv gives each project its own libraries"; "share the .pub key, never the other one"; "git keeps history, gh talks to github".
- **Accent:** violet behind "never the other one". No blue.
- **Bubbles:**
  - an (`think:true`): "i did not touch the mouse all morning."

### Epilogue

#### `5-01-open-a-terminal.js`

- **Reader gets:** an is now the one who helps: the same four steps work for the next person.
- **Caption:** "epilogue: a week later, hoa has a question"
- **People:** hoa (left, unsure, with a laptop on a small table), an (right, happy), tuan far right and smaller, happy, in the background.
- **Draw:** hoa's terminal, large enough to read: `$ gh repo clone your-name/homestay`, `Cloning into 'homestay'...`, `$ cd homestay`, `$ ls`, then `README.txt   exports   reports   scripts   server.log   sheets`. Above an, four small cards that echo page 1-10: `pwd`, `ls`, `cat`, `cd`.
- **Accent:** violet behind the `ls` line hoa typed. No blue.
- **Bubbles:**
  - hoa: "where is the bookings file?"
  - an: "start with README.txt. then follow the path."
  - tuan (`think:true`): "i remember that question."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you type these commands yourself.
- **Caption:** "the end" by hand at about 130px, then "reading about it is not enough. type it." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with three lines: `$ cd ~/learn_terminal`, `$ source .venv/bin/activate`, `$ terminal-learn`. Under it, 50px: "the course: learn terminal", then "github.com/marks-mentorships/learn_terminal" on its own line, then in grey "8 stages, mac and windows (WSL). the README shows how to install it."
- **Accent:** violet behind the repo address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a terminal window, bubbles overlapping faces
or each other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent
data. Compare every command and output with this brief, character by character: quotes, dashes, dots,
`>` or `>>`, spaces. Count the violet swipes (one at most) and blue marks (one at most).
Re-render until clean (usually two passes).
