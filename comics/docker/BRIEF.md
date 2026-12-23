# Comic brief: "docker, drawn"

A 48-page comic for the course "Docker". It is one comic in a series. The first one, "the analytics
stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The commands and outputs
come from the course or were run with Docker 29.8 (Engine) and Compose v5. Copy them exactly, do not improvise.

## Files

- Page scripts: `comics/docker/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/docker/src/2-05-named-volume.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/docker/images/<same name>.png`. The PDF binds the PNGs in file-name order,
  so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/docker/images/2-05-named-volume.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence from the page list, on one line>
```

- Render only your own files, from the root of the repo you work in, with Node 22 (the default `node`
  is 18, which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/docker/src/2-*.js
```

  The npm packages are already in `tools/node_modules`. Do not run npm.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it. Change the `// out:` line first.
  If you forget, you overwrite a page of the other comic.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x, y, w, h, 'terminal', title)` draws a terminal window and returns the y where its content
  starts. `'editor'` draws a file, `'browser'` a web page.
- `lines(arr, x, y, size, lh)` prints several lines of code or output. Leading spaces are kept.
- `person(x, gy, {s, pose, mood, look})`: pose `rest`, `wave`, `think` or `point` (with `to:[x,y]`),
  mood `happy`, `neutral` or `unsure`, look `-1` or `1`.
- `cyl(x, y, w, h)` draws a storage cylinder. Use it for volumes and databases.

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
   window, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, city names, error messages and
   anything a terminal prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles
   44 to 52px, terminal text 38 to 46px.
6. Real data on screens and papers. The commands, file names, rows and output must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box. No whales.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show a terminal or a file:

11. The prompt is a plain `$ ` in front of what the person types. Lines without `$` are output.
    A shell inside a container shows `/ # ` instead (page 1-09 only).
12. The handwriting font is not monospaced. For output with columns, place each column with its own
    `text()` call at a fixed x. In YAML and Python, draw each indent level at a fixed x too
    (two spaces = about 45px at 38px text).
13. Keep a line of code under about 66 characters at 38px. Break a command only where this brief breaks
    it, with the ` \` at the end of the line and two spaces at the start of the next.
14. `...` inside an output in this brief means "cut here". Draw the three dots. Do not fill in the rest.
15. Draw ticks and crosses with `curve`/`line`, and arrows with `arrow`, not with special characters.
16. In JS strings, escape backslashes and inner quotes. Then compare the PNG with this brief character by
    character: one wrong quote, dash or space makes a command false. Commands use straight quotes.
    Bubbles and captions may use `\u2019`.
17. Names are lowercase in captions and bubbles. Never write "he" or "she" for an, tuan, hoa or bao.
18. A container is always a rough box with its name on it. An image is a sealed parcel (a box with a
    taped cross) with its name on it. A named volume is a cylinder outside every container box.
    Use the same three shapes on every page.
19. Do not name or draw any company, tool or repo that is not in this brief.
20. Terminals leave out noise: the long id that `docker run -d` prints, the build output, the names that
    `docker stop`, `rm` and `up` print, the `Successfully copied` line of `docker cp`, and the `LINE 1` lines of
    psql. Do not add them.

## Story

**When.** After the terminal and git comics. an already types commands and keeps work in git. The company
now needs the same data work to run on more than one machine: an's Mac, tuan's laptop, hoa's Windows
laptop, and later a server. A script that works for an fails for tuan. Installing the same Python, the same
packages and the same Postgres on every laptop is slow, and each laptop drifts. tuan says: stop sending
scripts, send the whole box. an learns Docker.

A reader who has not seen the other comics must still be able to follow every page.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character, on almost every page. Uses a Mac. Learns every idea. |
| tuan | engineer | Built the app. Knows Docker. The calm guide, in short, dry sentences. |
| linh | founder | Asks for one city's number. Not technical. Has no Python. |
| hoa | marketing lead | Has a Windows laptop with WSL (Ubuntu), so hoa shows the Linux side. |
| bao | sales lead | Wants the numbers on a page to open. Runs the whole stack in the epilogue. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *a box that runs anywhere* (course stages 0 to 2). an's script fails on tuan's laptop. an learns what
   images and containers are, runs and stops them, and finds out why last night's load stopped, by looking
   inside the box.
2. *doors, storage and a recipe* (stages 3 and 4). A sealed box is no use alone. an opens a port, sets up a
   database, loses three rows, keeps the next three in a volume, and then writes a Dockerfile so tuan
   can run the report.
3. *fast builds, one file* (stages 5 and 6). an rebuilds many times a day, so an orders the build well and
   keeps secrets out. Then the loader has to talk to the database, and long commands become one compose.yaml.
4. *ready, broken, clean* (stages 7 to 9). The stack starts in the wrong order, so an adds a healthcheck, and
   an API for bao. Things break, an has a method. Then an cleans up without losing data, and reads a stack
   somebody else wrote.

Epilogue: bao copies one settings file and starts the whole stack on a new laptop with one command. That is page 1-02, solved.

## Sample data

**The versions.** Always these full image names: `python:3.13.18-slim-bookworm`, `postgres:17.12-alpine`,
`nginx:1.30.9-alpine`, `alpine:3.25.1`. Never `latest`, except where page 1-03 explains it.

**The names.** Containers, images and the project are called `homestay` or `homestay-...`. (The course uses
the prefix `dlearn-` for the same objects. Do not draw `dlearn-`.)

**The bookings.** A small export with 240 bookings from early 2026, one row per booking. It is separate from
the rows in the other comics: do not add `user_id`, "Saigon", "Hue", or paid and pending orders. The password
`learn-docker` is a practice password for a database on one's own computer.

### Block A: `bookings.csv` (1 header line and 240 bookings)

```
booking_id,city,booked_on,nights,price_vnd,status
B0001,Hoi An,2026-01-03,2,600000,confirmed
B0002,Hoi An,2026-03-22,1,650000,cancelled
B0003,Hanoi,2026-02-15,1,450000,confirmed
```

Confirmed bookings by city: Da Lat 58, Da Nang 43, Hanoi 44, Hoi An 51 (196 together). 44 are cancelled. Total 240.

### Block B: the three versions of `report.py`

There are three small versions. Each page says which one it uses. Never mix their outputs.

*Version 1, plain Python, no packages.* It prints:

```
city,bookings,nights,revenue_vnd
Da Lat,58,212,104050000
Da Nang,43,133,94800000
Hanoi,44,154,83500000
Hoi An,51,197,125850000
```

*Version 2, a table. It needs the package tabulate* (`from tabulate import tabulate`). It prints:

```
| city    |   bookings |
|---------|------------|
| Da Lat  |         58 |
| Da Nang |         43 |
| Hanoi   |         44 |
| Hoi An  |         51 |
```

Without the package it stops with `ModuleNotFoundError: No module named 'tabulate'`.

*Version 3, one city, chosen with `--city`.* It prints `Hanoi: 44 confirmed bookings` or
`Da Nang: 43 confirmed bookings`.

### Block C: last night's load (chapter 1)

```
$ docker logs --tail 4 homestay-loader
loaded B0036 nights=2
loaded B0037 nights=3
ERROR B0038: nights is 'three', expected a number
stopped after 37 rows
```

Its exit code is 1. This was a test load of 60 rows with one bad value, not the file of block A, which is clean.

### Block D: the Dockerfile of version 1

```
FROM python:3.13.18-slim-bookworm
WORKDIR /app
COPY report.py bookings.csv ./
CMD ["python", "report.py"]
```

### Block E: the Dockerfile of version 2, in the good order

```
FROM python:3.13.18-slim-bookworm
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY report.py bookings.csv ./
CMD ["python", "report.py"]
```

`requirements.txt` has one line: `tabulate==0.10.0`

### Block F: the Dockerfile of version 3

```
FROM python:3.13.18-slim-bookworm
WORKDIR /app
COPY report.py bookings.csv ./
ENTRYPOINT ["python", "report.py"]
CMD ["--city", "Hanoi"]
```

### Block G: the two-stage Dockerfile (page 3-05)

```
FROM python:3.13.18-slim-bookworm AS build
WORKDIR /app
COPY make_raw.py summarise.py ./
RUN python make_raw.py
RUN python summarise.py

FROM python:3.13.18-slim-bookworm
WORKDIR /app
COPY --from=build /app/summary.csv .
CMD ["cat", "summary.csv"]
```

`make_raw.py` writes `raw.csv` (400,000 page views of the site, 7.5 MB). `summarise.py` counts them into
`summary.csv`. The final image prints:

```
city,views
Da Lat,100159
Da Nang,99560
Hanoi,100126
Hoi An,100155
```

### Block H: `compose.yaml` at the end of chapter 3 (pages 3-08 to 3-10 build it up)

Page 3-09 shows this file, with the password still written in it:

```yaml
name: homestay

services:
  db:
    image: postgres:17.12-alpine
    environment:
      POSTGRES_USER: homestay
      POSTGRES_PASSWORD: learn-docker
      POSTGRES_DB: bookings
    volumes:
      - pgdata:/var/lib/postgresql/data

  load:
    build: ./load
    environment:
      DB_HOST: db
      DB_PASSWORD: learn-docker

volumes:
  pgdata:
```

In 3-10 both passwords become `${POSTGRES_PASSWORD:?set it in .env}`.
In chapter 3 the loader has a retry loop: it tries for 60 seconds until the database answers.

### Block I: the finished stack (chapter 4 and the epilogue; no page shows all of it)

```yaml
name: homestay

services:
  db:
    image: postgres:17.12-alpine
    environment:
      POSTGRES_USER: homestay
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}
      POSTGRES_DB: bookings
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "homestay", "-d", "bookings"]
      interval: 2s
      timeout: 3s
      retries: 15

  load:
    build: ./load
    environment:
      DB_HOST: db
      DB_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}
    depends_on:
      db:
        condition: service_healthy

  api:
    build: ./api
    environment:
      DB_HOST: db
      DB_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}
    ports:
      - "127.0.0.1:18088:8000"
    depends_on:
      load:
        condition: service_completed_successfully

volumes:
  pgdata:
```

The API answers `http://localhost:18088/cities` with:

```
{"Da Lat": 58, "Da Nang": 43, "Hanoi": 44, "Hoi An": 51}
```

In chapter 4 the loader connects once, with no retry loop: Compose does the waiting.

### Block J: container lists

The real `docker ps -a` prints seven columns. The pages draw only the names and the status, and use the
command that prints just those two. Draw it as `$ docker ps -a` or `$ docker compose ps -a` with the
small grey note "two of the columns". The status text is exact.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about Docker: a program and everything it needs, packed in one box that runs anywhere.
- **Caption:** no `cCaption`. Title by hand, about 130px: "docker,", then "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), pose `wave`, mood happy, beside the box.
- **Draw:** one big open cardboard box, label `homestay-table`. Looking out of it: a paper `report.py`, a paper `bookings.csv`, a small box "python 3.13", a small box "tabulate". Behind it, in grey, three plain laptops with a dotted line from the box to each.
- **Accent:** violet behind `homestay-table`. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. more laptops, more trouble."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, one grey line (38px): an / analyst / "uses a mac"; tuan / engineer / "built the app"; linh / founder / "has no python"; hoa / marketing lead / "uses windows"; bao / sales lead / "just wants a page".
- **Draw:** below the row, a contents box with four lines: "1  a box that runs anywhere", "2  doors, storage and a recipe", "3  fast builds, one file", "4  ready, broken, clean".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "my script works. on my laptop."
  - tuan: "that is the problem."

### Chapter 1: a box that runs anywhere (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about running programs in containers and looking inside them.
- **Caption:** `cChapter('chapter 1', 'a box that runs anywhere', 'an stops sending scripts and starts sending boxes')`.
- **People:** none.
- **Draw:** a sealed parcel (an image) labelled `python:3.13.18-slim-bookworm`, and three arrows to three identical open boxes (containers).
- **Accent:** no extra violet. One arrow may be blue.
- **Bubbles:** none.

#### `1-02-works-on-my-machine.js`

- **Reader gets:** the same script fails on another computer when that computer lacks something the script needs.
- **Caption:** "an sends report.py to tuan. it is the same file. it does not do the same thing."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** two laptops side by side. an's: `$ python3 report.py`, then the first four lines of the version 2 output (block B: header, dashes, Da Lat, Da Nang) and `...`. tuan's: `$ python3 report.py`, then the error broken over two lines: `ModuleNotFoundError:` / `No module named 'tabulate'`. A hand-drawn tick over an's laptop, a cross over tuan's. Grey note between them: "same script, different computers".
- **Accent:** violet behind the error. No blue.
- **Bubbles:**
  - an: "it works on my machine."
  - tuan: "then send me your machine."

#### `1-03-image-and-container.js`

- **Reader gets:** an image is a package that does not change, and a container is one run of it; you can start many from one image.
- **Caption:** "an image is the package. a container is one run of it."
- **People:** an (left, `think`, unsure), tuan (right, happy).
- **Draw:** left to right: a shelf labelled "registry (Docker Hub)" with grey note "where images are downloaded from"; an arrow `docker pull` to one sealed parcel "image" with the label `python:3.13.18-slim-bookworm`; from it an arrow `docker run` to three open boxes "container", each with its own small paper: "own name, own files". Below the parcel, split its label: `python` "the name", `3.13.18-slim-bookworm` "the tag: which version". Grey note: "no tag means latest, and latest can change".
- **Accent:** violet behind the tag. No blue.
- **Bubbles:**
  - an: "if i break one box, is the image broken too?"
  - tuan: "no. throw the box away and start another."

#### `1-04-client-and-server.js`

- **Reader gets:** the docker command only sends requests; a server in the background does the work, and it runs Linux.
- **Caption:** "docker has two parts. the one you type, and the one that works."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a big outline "an's mac". Inside it, left, a terminal "client: the docker command" with three lines: `$ docker version \` / `  --format '{{.Server.Version}} {{.Server.Os}}'` / `29.8.2 linux`. Inside it, right, a smaller outline "a small linux virtual machine", holding a box "server: builds and runs" with two container boxes under it. An arrow from the client to the server: "please run this". Grey note: "no server? docker is not started. open it and wait".
- **Accent:** violet behind `linux`. Blue arrow from client to server.
- **Bubbles:**
  - an: "why does my mac say linux?"
  - tuan: "containers are linux. your mac keeps a small one."

#### `1-05-docker-run.js`

- **Reader gets:** in docker run, flags for Docker come before the image name, and the command for the container comes after it.
- **Caption:** "an runs the right python without installing it"
- **People:** an (happy).
- **Draw:** a wide terminal: `$ docker run --rm python:3.13.18-slim-bookworm python --version` then `Python 3.13.18`. Under it, the same command cut into four pieces, each with a label: `docker run` "make a container and start it"; `--rm` "remove it when it ends"; `python:3.13.18-slim-bookworm` "the image"; `python --version` "the command to run inside". A bracket over the first two pieces "for docker", a bracket over the last piece "for the container".
- **Accent:** violet behind the image name in the cut-up command. No blue.
- **Bubbles:**
  - an: "one line. and my laptop is as clean as before."

#### `1-06-life-of-a-container.js`

- **Reader gets:** a stopped container still exists with its name and files until you remove it, and only docker ps -a shows it.
- **Caption:** "stopped is not gone"
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** top, three states in a row: "running", "exited", "gone". Arrows: `docker run -d` (into running), `docker stop` (running to exited), `docker start` (exited back to running), `docker rm` (exited to gone). Grey note at `-d`: "in the background". Below, a terminal: `$ docker run -d --name homestay-web nginx:1.30.9-alpine`, `$ docker stop homestay-web`, `$ docker ps` with only a header row `NAMES   STATUS`, `$ docker ps -a` with the header and the row `homestay-web   Exited (0) 5 seconds ago`. (Leave out the long id that the first line prints and the name that `docker stop` prints.) Grey note as in block J.
- **Accent:** violet behind the `Exited (0)` row. The `docker start` arrow is blue.
- **Bubbles:**
  - an: "the list is empty. where did it go?"
  - tuan: "add -a. it still owns its name until you remove it."

#### `1-07-exit-codes.js`

- **Reader gets:** when a container's main program ends, it leaves a number: 0 means success and anything else is a clue.
- **Caption:** "a container lives as long as its main program. then it leaves a number."
- **People:** an (`point` at the cards).
- **Draw:** four cards in a 2x2 grid, each a container box with a big number on it: `0` "success"; `1` "the program reported an error"; `127` "the command was not found"; `137` "killed from outside". Under the grid, a terminal: `$ docker inspect --format '{{.State.ExitCode}}' homestay-loader` then `1`.
- **Accent:** violet behind the `1` that the terminal prints. No blue.
- **Bubbles:**
  - an: "zero is good news. last night's load says one."

#### `1-08-read-the-logs.js`

- **Reader gets:** docker logs shows what a container printed, even after it stopped, so the reason is usually there.
- **Caption:** "last night's load stopped. an asks the box what happened."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a big terminal with block C in full. Beside it, a stopped container box `homestay-loader`, its lid closed, with a long paper strip coming out. Grey notes: "`--tail 4`: only the last 4 lines", "`-f`: keep following".
- **Accent:** violet behind the `ERROR B0038` line. No blue.
- **Bubbles:**
  - an: "somebody typed three as a word."
  - tuan: "always read the log before you guess."

#### `1-09-go-inside.js`

- **Reader gets:** docker exec runs a command inside a running container, and changes made there vanish with that container.
- **Caption:** "docker exec opens a door into a running box"
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a container box `homestay-web`, one side cut open. Inside it a terminal: `$ docker exec -it homestay-web sh`, `/ # ls /usr/share/nginx/html`, `50x.html    index.html`, `/ # exit`. Labels: at `-it` "keep my keyboard connected"; at `sh` "alpine images have sh, not bash"; at `exit` "leaves the shell. the box keeps running".
- **Accent:** violet behind `docker exec -it homestay-web sh`. No blue.
- **Bubbles:**
  - an: "i could fix the file right here."
  - tuan: "and lose the fix with the box. fix the image instead."

#### `1-10-ask-and-take.js`

- **Reader gets:** docker inspect answers one exact question about a container, and docker cp takes a file out, even when it is stopped.
- **Caption:** "the report box has finished. the file is still inside it."
- **People:** an (`wave`, happy).
- **Draw:** two terminals, one above the other. Top, headed "ask one fact": `$ docker inspect --format '{{.State.Status}}' homestay-report` then `exited`. Bottom, headed "take one file": `$ docker cp homestay-report:/out/summary.csv .`, `$ cat summary.csv`, then the five lines `city,bookings`, `Hanoi,44`, `Da Nang,43`, `Hoi An,51`, `Da Lat,58`. Between them the closed box `homestay-report` with a paper `summary.csv` leaving it. Grey notes: "docker exec needs a running box. docker cp does not." and "do this before docker rm".
- **Accent:** violet behind the `docker cp` command. Blue arrow from the box to the paper.
- **Bubbles:**
  - an: "rescued. now i can remove the box."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "an image is the package, a container is one run of it"; "flags go before the image, the command goes after"; "stopped is not gone: docker ps -a"; "exit code 0 is success, the log says the rest"; "logs, exec, inspect, cp: look before you guess".
- **Accent:** violet behind "look before you guess". No blue.
- **Bubbles:**
  - an (`think:true`): "the box is closed. how does anybody reach it?"

### Chapter 2: doors, storage and a recipe (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about connecting a container to your computer and then building an image of your own.
- **Caption:** `cChapter('chapter 2', 'doors, storage and a recipe', 'an connects the box to the world, then builds one')`.
- **People:** none.
- **Draw:** one container box with three things attached: a small door on its side, a cylinder below joined by a pipe, and a paper titled `Dockerfile` leaning on it.
- **Accent:** no extra violet. The door may be blue.
- **Bubbles:** none.

#### `2-02-publish-a-port.js`

- **Reader gets:** a container's port is closed to your computer until you publish it with -p, your port first and the container's port second.
- **Caption:** "the web server runs. an's browser finds nothing. the box has no door yet."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a terminal: `$ docker run -d --name homestay-web \` / `  -p 127.0.0.1:18088:80 nginx:1.30.9-alpine`. Below it, a browser window with the address `localhost:18088` and the page text "Welcome to nginx!", an arrow to a door marked `18088` on "an's computer", then to a door marked `80` on the container box `homestay-web`. Split the flag into labels: `127.0.0.1` "only this computer", `18088` "my port", `80` "the box's port".
- **Accent:** violet behind `18088:80`. The arrow between the two doors is blue.
- **Bubbles:**
  - an: "my door first, then the box's door."
  - tuan: "without 127.0.0.1, others on your wi-fi may knock too."

#### `2-03-settings-with-e.js`

- **Reader gets:** a container gets its settings as environment variables, and the postgres image uses three of them to set up your database.
- **Caption:** "an gets a real database without installing one. three settings go in with the box."
- **People:** an (happy).
- **Draw:** a terminal, five lines: `$ docker run -d --name homestay-db \` / `  -e POSTGRES_USER=homestay \` / `  -e POSTGRES_PASSWORD=learn-docker \` / `  -e POSTGRES_DB=bookings \` / `  postgres:17.12-alpine`. Labels on the three `-e` lines: "who logs in", "the password", "the database it makes". Below, the container box `homestay-db` with three small paper tags hanging on it. Grey notes: "no spaces around =" and "anybody who can run docker inspect can read these".
- **Accent:** violet behind the `POSTGRES_DB` line. No blue.
- **Bubbles:**
  - an: "a whole postgres. in one command."

#### `2-04-the-new-box-is-empty.js`

- **Reader gets:** files a container writes belong to that container, so a new container from the same image starts without them.
- **Caption:** "an loads three cities, removes the box, and starts a new one"
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** three steps left to right. Step 1: box `homestay-db` holding a small table `city` with rows `Hanoi`, `Hoi An`, `Da Lat`. Step 2: `docker rm -f homestay-db`, the box crossed out. Step 3: a new box `homestay-db`, empty. Below, a terminal: `$ docker exec homestay-db psql -U homestay -d bookings \` / `  -c "select count(*) from city"` / `ERROR:  relation "city" does not exist`.
- **Accent:** violet behind the `ERROR` line. No blue.
- **Bubbles:**
  - an: "same name, same image. where are my cities?"
  - tuan: "you started a new box. new boxes start empty."

#### `2-05-named-volume.js`

- **Reader gets:** a named volume is storage outside the container, so a new container with the same volume sees the old data.
- **Caption:** "so an keeps the data outside the box"
- **People:** an (happy).
- **Draw:** top, a terminal with three lines: `$ docker run -d --name homestay-db ... \` / `  -v homestay-pgdata:/var/lib/postgresql/data \` / `  postgres:17.12-alpine`. Grey note at the dots: "the three -e settings from before". Middle: a cylinder `homestay-pgdata` with the three cities in it. To its left the old box, crossed out in grey, with a pipe to the cylinder. To its right the new box, with a pipe to the cylinder. Bottom, a terminal: `$ docker exec homestay-db psql -U homestay -d bookings \` / `  -At -c "select count(*) from city"` / `3`.
- **Accent:** violet behind the cylinder's name. The pipe to the new box is blue.
- **Bubbles:**
  - an: "boxes come and go. the volume stays."

#### `2-06-bind-mount.js`

- **Reader gets:** a bind mount shows a folder of your own inside the container, and ro lets the container read it but not change it.
- **Caption:** "for files an already has, the box can look into an's own folder"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a terminal: `$ docker run --rm -v "$PWD/data:/data:ro" \` / `  python:3.13.18-slim-bookworm python /data/count.py` / `240 bookings`. Below: left, an's folder `data` with `bookings.csv` and `count.py`; right, a container box with a window labelled `/data` through which the same two files are visible. Labels on the flag: `$PWD/data` "my folder", `/data` "where the box sees it", `ro` "read only". Grey note, two lines: "starts with a path: my folder" / "a plain name: a named volume".
- **Accent:** violet behind `:ro`. Blue arrow from the folder to the window.
- **Bubbles:**
  - an: "it counted my file without a copy."
  - tuan: "and it cannot damage it."

#### `2-07-who-owns-the-file.js`

- **Reader gets:** many containers run as root, so on Linux their files belong to root unless you pass your own user number with --user.
- **Caption:** "on hoa's linux side, the box wrote a file that hoa cannot edit"
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** two terminals titled "hoa, Ubuntu on windows (WSL)". First, headed "before": `$ ls -l out/report.txt`, `-rw-r--r-- 1 root root 3 Apr  6 10:00 out/report.txt`. Second, headed "after": `$ docker run --rm --user "$(id -u):$(id -g)" \` / `  -v "$PWD/out:/out" alpine:3.25.1 \` / `  sh -c 'echo ok > /out/report.txt'`, `$ ls -l out/report.txt`, `-rw-r--r-- 1 hoa hoa 3 Apr  6 10:05 out/report.txt`. Between them the grey note "hoa made the folder out, and removed the old file first". Labels: `id -u` "my user number", `id -g` "my group number". Grey note at the bottom: "a mac hides this problem. a script you share still needs the fix."
- **Accent:** violet behind `hoa hoa`. No blue.
- **Bubbles:**
  - hoa: "why does root own my report?"
  - an: "the box ran as root. tell it who you are."

#### `2-08-first-dockerfile.js`

- **Reader gets:** a Dockerfile is a recipe: a base image, your files and a start command, and docker build turns it into an image.
- **Caption:** "until now an ran other people's images. today an writes one."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** an editor window titled `Dockerfile` with block D. A label to each line: `FROM` "start from this image"; `WORKDIR` "work in this folder"; `COPY` "put my files in"; `CMD` "what to run at start". Below, a terminal: `$ docker build -t homestay-report .`, `$ docker run --rm homestay-report`, `city,bookings,nights,revenue_vnd`, `Da Lat,58,212,104050000`, `...`. Label the dot: "the folder to build from". Grey note: "the first report. no packages yet." (Version 1 of block B.)
- **Accent:** violet behind `docker build -t homestay-report .`. Blue circle around the dot.
- **Bubbles:**
  - an: "the script, the data and python. all in the box."
  - tuan: "now it runs on my laptop too."

#### `2-09-run-or-cmd.js`

- **Reader gets:** RUN happens once while the image is built, and CMD happens every time a container starts.
- **Caption:** "the table report needs a package. an puts the install into the recipe."
- **People:** an (`think`, happy).
- **Draw:** an editor window titled `Dockerfile` with block E. A small paper beside it: `requirements.txt`, `tabulate==0.10.0`. Under the editor a timeline with two parts. "build, once": a hammer and `RUN pip install ...`. "start, every time": three container boxes, each with `CMD python report.py`. An arrow from the `RUN` line to the first part and from the `CMD` line to the second. (Version 2 of block B. Do not print its output.)
- **Accent:** violet behind the `RUN` line. No blue.
- **Bubbles:**
  - an: "install at build time. print at start time."

#### `2-10-entrypoint-and-cmd.js`

- **Reader gets:** ENTRYPOINT is the part that always runs, CMD holds the defaults, and words after the image name replace only the defaults.
- **Caption:** "linh wants one city at a time, and no python words"
- **People:** linh (left, happy), an (right, happy).
- **Draw:** an editor window with the last two lines of block F: `ENTRYPOINT ["python", "report.py"]` "always runs" and `CMD ["--city", "Hanoi"]` "the default, you can replace it". Below, a terminal: `$ docker run --rm homestay-city`, `Hanoi: 44 confirmed bookings`, `$ docker run --rm homestay-city --city "Da Nang"`, `Da Nang: 43 confirmed bookings`. An arrow from `--city "Da Nang"` up to the `CMD` line.
- **Accent:** violet behind `--city "Da Nang"`. The arrow is blue.
- **Bubbles:**
  - linh: "how is Da Nang doing?"
  - an: "put the city at the end. 43 confirmed."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "-p my port : the box's port, on 127.0.0.1"; "-e gives settings, --user says who i am"; "a new box starts empty, a named volume stays"; "RUN is for the build, CMD is for the start"; "ENTRYPOINT is fixed, CMD is the default".
- **Accent:** violet behind "a named volume stays". No blue.
- **Bubbles:**
  - an (`think:true`): "i build ten times a day now. what does docker do each time?"

### Chapter 3: fast builds, one file (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about building quickly and running several containers from one file.
- **Caption:** `cChapter('chapter 3', 'fast builds, one file', 'an builds many times a day, and one box is no longer enough')`.
- **People:** none.
- **Draw:** left, a stack of five flat layers. Right, one paper `compose.yaml` with lines to two container boxes, `db` and `load`.
- **Accent:** no extra violet. One line may be blue.
- **Bubbles:** none.

#### `3-02-layers.js`

- **Reader gets:** an image is a stack of layers, and Docker reuses a layer when the step and its files are the same as before.
- **Caption:** "an image is a stack. each step of the recipe puts a layer on top."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a tall stack of four flat slabs, from bottom to top: `FROM python:3.13.18-slim-bookworm`, `COPY requirements.txt`, `RUN pip install`, `COPY report.py bookings.csv`. Grey note: "WORKDIR and CMD are steps too. they add almost nothing." Beside it, a terminal headed "second build, nothing changed": `$ docker build -t homestay-table .`, `=> CACHED [2/5] WORKDIR /app`, `=> CACHED [3/5] COPY requirements.txt .`, `=> CACHED [4/5] RUN pip install ...`, `=> CACHED [5/5] COPY report.py bookings.csv ./`. The step numbers are of block E.
- **Accent:** violet behind one `CACHED`. No blue.
- **Bubbles:**
  - an: "it did nothing. and that was fast."
  - tuan: "cached means: i already have that layer."

#### `3-03-order-matters.js`

- **Reader gets:** the first changed step makes every step below it run again, so put what changes rarely at the top and your code at the bottom.
- **Caption:** "an edits one line of report.py. which steps run again?"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** two stacks of steps, read from top to bottom like the file. Left, headed "code first": `FROM ...`, `WORKDIR /app`, `COPY . .`, `RUN pip install ...`; a line under `WORKDIR`, and the two steps below it marked "again". Right, headed "packages first": `FROM ...`, `WORKDIR /app`, `COPY requirements.txt .`, `RUN pip install ...`, `COPY report.py bookings.csv ./`; only the last step marked "again", the ones above it "cached". Grey arrow down the side: "changes rarely" at the top, "changes every day" at the bottom.
- **Accent:** violet behind the last step on the right. No blue.
- **Bubbles:**
  - an: "so the slow step goes above my code."
  - tuan: "one change rebuilds everything below it."

#### `3-04-dockerignore.js`

- **Reader gets:** COPY . . takes everything in the folder, secrets too, so .dockerignore lists what must stay out of the image.
- **Caption:** "an tries a shorter recipe: COPY . . it takes the whole folder. even the password file."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** left, a folder with six items: `report.py`, `bookings.csv`, `Dockerfile`, `db.secret`, `.venv`, `raw`. In the middle a small editor window titled `.dockerignore` with four lines: `db.secret`, `.venv`, `raw`, `Dockerfile`, drawn like a fence. Right, a sealed parcel (the image) with a terminal under it: `$ docker run --rm homestay-ignore ls -A`, `.dockerignore`, `bookings.csv`, `report.py`. (Version 1 of the report, so there is no `requirements.txt`.) Grey note: "a later RUN rm only hides a secret. the layer below still holds it."
- **Accent:** violet behind `db.secret` in the `.dockerignore` file. No blue.
- **Bubbles:**
  - tuan: "you almost shipped our password."
  - an: "not any more. it never enters the build."

#### `3-05-two-stages.js`

- **Reader gets:** a multi-stage build does the heavy work in one stage and copies only the result into the image you ship.
- **Caption:** "the raw file is big. the answer is small. an ships only the answer."
- **People:** an (happy).
- **Draw:** two boxes. Left, headed "stage 1: build" with `FROM ... AS build`, the big paper `raw.csv` "7.5 MB" and the small paper `summary.csv`. Right, headed "stage 2: the image" with only the small paper `summary.csv`. Between them an arrow labelled `COPY --from=build /app/summary.csv .`. Under the left box in grey: "stays behind". Below, a terminal: `$ docker run --rm homestay-views`, then the five lines of output of block G. Do not draw the whole Dockerfile.
- **Accent:** violet behind the `COPY --from=build` label. The arrow is blue.
- **Bubbles:**
  - an: "every server downloads this. so it should be small."

#### `3-06-names-on-a-network.js`

- **Reader gets:** on a network you create, containers find each other by name.
- **Caption:** "the loader must reach the database. each one sits in its own box."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a dashed cloud `homestay-net` around two container boxes: `homestay-db` and "a second box". An arrow between them labelled "hello, homestay-db". Below, a terminal: `$ docker network create homestay-net`, `$ docker run -d --name homestay-db --network homestay-net ...`, `$ docker run --rm --network homestay-net \` / `  postgres:17.12-alpine pg_isready -h homestay-db`, `homestay-db:5432 - accepting connections`. (Leave out the ids that the first two commands print.) Grey notes: "pg_isready asks: do you accept connections?" and "on the default network, names do not work".
- **Accent:** violet behind the `accepting connections` line. The arrow is blue.
- **Bubbles:**
  - an: "the box's name is its address?"
  - tuan: "yes. but both boxes must be on the network."

#### `3-07-localhost-is-me.js`

- **Reader gets:** inside a container, localhost means that same container, so use the other container's name and its own port.
- **Caption:** "an asks for localhost, and nobody answers"
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** two container boxes, "client" and `homestay-db`. From the client an arrow `localhost` that curls back into the client itself, and a straight arrow `homestay-db:5432` to the other box. Outside both, "an's computer" with a door `15432` leading to the db's door `5432`. Below, three result lines in a terminal: `localhost:5432 - no response` (cross), `homestay-db:15432 - no response` (cross), `homestay-db:5432 - accepting connections` (tick). Grey note at the outer door: "the published port is only for my computer".
- **Accent:** violet behind the third line. The curling arrow is blue.
- **Bubbles:**
  - an: "but localhost works in my browser."
  - tuan: "in a box, localhost is the box itself."

#### `3-08-flags-become-a-file.js`

- **Reader gets:** Docker Compose reads the same settings from a file called compose.yaml, so you stop typing long commands.
- **Caption:** "an is tired of typing it. docker compose reads it from a file."
- **People:** an (happy).
- **Draw:** left, a crumpled paper with the long command: `docker run -d` / `--name homestay-db` / `-e POSTGRES_USER=homestay` / `-e POSTGRES_PASSWORD=learn-docker` / `-e POSTGRES_DB=bookings` / `-v pgdata:/var/lib/postgresql/data` / `postgres:17.12-alpine`. Right, an editor window `compose.yaml` with block H without the `load` service: `name: homestay`, the whole `db` service, and `volumes:` / `pgdata:` at the bottom (Compose stops with an error if those two lines are missing). Thin grey lines join each flag to its key: `--name` to `db:`, `-e` to `environment:`, `-v` to `volumes:`, the image to `image:`. Below: `$ docker compose up -d`. Grey note: "spaces, never tabs".
- **Accent:** violet behind `db:`. No blue.
- **Bubbles:**
  - an: "now it lives in git, not in my memory."

#### `3-09-a-stack-of-two.js`

- **Reader gets:** one compose file starts a database and a loader together, on one network, where the service name is the host name.
- **Caption:** "two services, one file, one command"
- **People:** an (left, happy), linh (right, happy).
- **Draw:** left, an editor window with block H without its first `environment:` block under `db` (draw `...` there), so the page shows `db`, the volume line, `load` with `build: ./load`, `DB_HOST: db`, and the `volumes:` / `pgdata:` pair at the bottom. Right, the picture: a dashed outline "homestay" around box `db` with a cylinder `pgdata`, and box `load` with an arrow to `db`. Below, a terminal: `$ docker compose up -d --build`, `$ docker compose logs load`, `load-1  | try 1: ... Connection refused`, `load-1  | loaded 240 bookings`. Grey note: "`--build` builds the image again after a code change" and "this loader tries until the database answers".
- **Accent:** violet behind `loaded 240 bookings`. Blue arrow from `load` to `db`.
- **Bubbles:**
  - linh: "are all our bookings in there?"
  - an: "all 240. and i typed one line."

#### `3-10-password-out-of-the-file.js`

- **Reader gets:** compose.yaml takes the password from a .env file that stays out of git, and it stops with a clear message when the value is missing.
- **Caption:** "compose.yaml goes to git. the password must not."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** an editor window with one changed line: `POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}`. Three small papers under it: `.env` with `POSTGRES_PASSWORD=learn-docker`, a stamp "not in git"; `env.example` with `POSTGRES_PASSWORD=change-me`, a stamp "in git"; `compose.yaml`, a stamp "in git". Below, a terminal headed "without .env": `$ docker compose config`, `error while interpolating ...: required variable` / `POSTGRES_PASSWORD is missing a value: set it in .env`. Grey note: ".env fills in compose.yaml. it does not go into the box by itself."
- **Accent:** violet behind `${POSTGRES_PASSWORD:?set it in .env}`. No blue.
- **Bubbles:**
  - tuan: "what if somebody forgets the file?"
  - an: "then it stops, and says what is missing."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "an image is layers: rare changes first, my code last"; "ship the answer, leave the raw data and the secrets out"; "boxes find each other by name on one network"; "in a box, localhost is the box itself"; "one compose.yaml in git, the password in .env".
- **Accent:** violet behind "localhost is the box itself". No blue.
- **Bubbles:**
  - an (`think:true`): "the loader keeps knocking. can the stack wait for me?"

### Chapter 4: ready, broken, clean (stages 7 to 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about starting a stack in the right order, fixing it when it breaks, and cleaning up safely.
- **Caption:** `cChapter('chapter 4', 'ready, broken, clean', 'an runs the stack every day, so every day something happens')`.
- **People:** none.
- **Draw:** three container boxes in a row: one with a heart on it ("ready"), one with a crack ("broken"), one being swept by a broom ("clean").
- **Accent:** no extra violet. The heart may be blue.
- **Bubbles:** none.

#### `4-02-started-is-not-ready.js`

- **Reader gets:** a container counts as up as soon as its program starts, but the database inside may need a few more seconds.
- **Caption:** "an takes the retry loop out of the loader. the loader now asks once, and too early."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** a small editor strip with the short form: `depends_on: [db]`, grey note "this only orders the starts". Then a timeline with two rows. Row `db`: "started", then a long part "preparing its folder", then "ready". Row `load`: "started" right after db started, an arrow up to `db` in the "preparing" part, a cross, "ended". Below, a terminal: `$ docker compose ps -a`, the header `NAME   STATUS`, the rows `homestay-db-1   Up 4 seconds` and `homestay-load-1   Exited (1) 3 seconds ago`, then `$ docker compose logs load`, `load-1  | ... port 5432 failed: Connection refused`. Grey notes: "first start, with an empty volume", and the one of block J.
- **Accent:** violet behind `Exited (1)`. The arrow with the cross is blue.
- **Bubbles:**
  - an: "but the database was up!"
  - tuan: "up means started. it does not mean ready."

#### `4-03-healthcheck.js`

- **Reader gets:** a healthcheck asks the database again and again if it is ready, and service_healthy makes the loader wait for a yes.
- **Caption:** "so an teaches docker to ask: are you ready?"
- **People:** an (happy).
- **Draw:** two editor strips. Under `db:` the lines `healthcheck:` / `  test: ["CMD", "pg_isready", "-h", "127.0.0.1", ...]` / `  interval: 2s` / `  timeout: 3s` / `  retries: 15`. Under `load:` the lines `depends_on:` / `  db:` / `    condition: service_healthy`. Below, three box pictures in a row with arrows: `db` "starting", `db` "healthy" with a heart, then `load` "starts now". Under them a terminal: `$ docker compose logs load`, `load-1  | loaded 240 bookings`. Grey note at `-h 127.0.0.1`: "without it, the first yes can come too early".
- **Accent:** violet behind `condition: service_healthy`. No blue.
- **Bubbles:**
  - an: "nobody guesses. nobody sleeps ten seconds and hopes."

#### `4-04-three-in-a-row.js`

- **Reader gets:** a job that runs once can be a step too: the API starts only after the loader has ended with code 0.
- **Caption:** "bao wants a page to open, so the stack gets a third service"
- **People:** bao (left, happy), an (right, happy).
- **Draw:** three boxes with arrows: `db` "healthy", then `load` "ended with 0", then `api` "up". On the arrows: `service_healthy` and `service_completed_successfully`. Below left, a terminal: `$ docker compose ps -a`, header `NAME   STATUS`, rows `homestay-api-1   Up 2 seconds`, `homestay-db-1   Up 7 seconds (healthy)`, `homestay-load-1   Exited (0) 2 seconds ago`. Under it, a browser titled "an's laptop": address `localhost:18088/cities`, content `{"Da Lat": 58, "Da Nang": 43, "Hanoi": 44, "Hoi An": 51}`. Grey note at the load row: "ended is fine. it was a job."
- **Accent:** violet behind the JSON. Blue arrow from `load` to `api`.
- **Bubbles:**
  - bao: "Hoi An has 51. can i have this on my laptop?"
  - an: "yes. you only need docker and this folder."

#### `4-05-why-no-change.js`

- **Reader gets:** restart runs the same old image, up -d picks up new settings, and up -d --build picks up new code.
- **Caption:** "tuan has a small room service. the code says 7 now. the page still says 4."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** (This is a separate little stack of tuan's with one service, `web`. It is not part of block I.) A paper `app.py` with `4` crossed out and `7` written beside it. Then a table with three rows, command on the left and the page's text on the right: `docker compose restart web` / "Open rooms in Hanoi: 4"; `docker compose up -d` / "Open rooms in Hanoi: 4"; `docker compose up -d --build` / "Open rooms in Hanoi: 7". Three grey labels at the side: "same box again", "new settings only", "new image, new box".
- **Accent:** violet behind the third row. No blue.
- **Bubbles:**
  - tuan: "i restarted it three times."
  - an: "the image holds the old copy. build it again."

#### `4-06-four-steps.js`

- **Reader gets:** when a container will not work, go in order: state, logs, settings, look inside; then change one thing.
- **Caption:** "a small job is broken. an does not guess. an goes in order."
- **People:** an (`point` at the steps).
- **Draw:** four numbered steps down the page, each with one or two lines. "1 state": `$ docker ps -a`, `homestay-job   Exited (1) 3 seconds ago`. "2 logs": `$ docker logs homestay-job`, `KeyError: 'CITY'`, grey note "the last line of a longer error". "3 settings": `$ docker inspect --format '{{json .Config.Env}}' homestay-job`, grey note "no CITY in the list". "4 look inside": `$ docker run --rm -it homestay-job sh`, grey note "not needed this time". Under a line, "the fix": `$ docker run --rm -e CITY=Hanoi homestay-job`, `report for Hanoi`.
- **Accent:** violet behind `KeyError: 'CITY'`. No blue.
- **Bubbles:**
  - an: "the job wants a city. nobody gave it one."

#### `4-07-port-is-taken.js`

- **Reader gets:** only one container at a time can use a port on your computer, so change your side, the number on the left of the last colon.
- **Caption:** "two web pages want the same door"
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** "an's computer" with one door `18088` and two container boxes that both reach for it: `homestay-web` got it, `homestay-docs` did not. Each box has its own door `80`. Below, a terminal: `$ docker run -d --name homestay-docs \` / `  -p 127.0.0.1:18088:80 nginx:1.30.9-alpine`, `... Bind for 127.0.0.1:18088 failed:` / `port is already allocated`. Then "the fix": `$ docker rm homestay-docs`, `$ docker run -d --name homestay-docs \` / `  -p 127.0.0.1:18089:80 nginx:1.30.9-alpine`. Grey note at the `rm` line: "the failed box still holds its name".
- **Accent:** violet behind `18089`. Blue circle around the door `18088`.
- **Bubbles:**
  - hoa: "both boxes use port 80. is that the problem?"
  - an: "no. each box has its own 80. my 18088 is taken."

#### `4-08-out-of-memory.js`

- **Reader gets:** when a job stops with no error and exit code 137, ask Docker if it ran out of memory.
- **Caption:** "this job has no error message. the log simply stops."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** a container box `homestay-bigjob` with a glass inside filled over the rim, a line on it "limit: 64 MB". Below, a terminal: `$ docker logs homestay-bigjob`, `reading file`, `$ docker inspect --format \` / `  '{{.State.ExitCode}} {{.State.OOMKilled}}' homestay-bigjob`, `137 true`. Labels: `137` "killed from outside", `true` "out of memory". Grey note: "137 alone is no proof. docker kill gives it too."
- **Accent:** violet behind `137 true`. No blue.
- **Bubbles:**
  - an: "it did not even say goodbye."
  - tuan: "it was killed. it had no time to write."

#### `4-09-clean-up.js`

- **Reader gets:** down removes the containers and keeps the data, down -v deletes the data too, and a prune takes from every project on the computer.
- **Caption:** "the disk of the shared computer is almost full. an cleans up, slowly."
- **People:** an (left, happy), tuan (right, unsure).
- **Draw:** two halves. Left, headed `docker compose down`: the boxes `db`, `load`, `api` crossed out, the cylinder `homestay_pgdata` still there, a tick. Right, headed `docker compose down -v`: the boxes and the cylinder crossed out, "the data is gone for good". Below, a strip headed "only my old jobs": `$ docker ps -a --filter label=homestay.job=nightly`, grey note "look first, then remove the same list"; `$ docker rm $(docker ps -aq --filter label=homestay.job=nightly)`. Grey line at the bottom: "docker system prune -a does not know which project is yours".
- **Accent:** violet behind the cylinder on the left. No blue.
- **Bubbles:**
  - tuan: "please, no prune. i have boxes there too."
  - an: "by name, or by label. only mine."

#### `4-10-read-a-big-one.js`

- **Reader gets:** a big compose file is read by its services first: for each one ask which image, which command, which ports, and what it waits for.
- **Caption:** "tuan sends a stack that an did not write. an starts with the names."
- **People:** an (happy).
- **Draw:** top, a terminal: `$ docker compose -f stack.yaml config --services`, then `metadata`, `init`, `scheduler`, `worker`, `web`. Grey note: "it starts nothing. the order can differ." Below, the map an draws: a box `metadata` "postgres" with a heart; arrows from it to `init`, `worker` and `web`, all "waits for healthy"; an arrow from `init` "runs once" to `scheduler`; at `web` a door `18090`. (`scheduler` waits for `metadata` too: draw a thin line.) A dashed box `monitor` on the side with the grey note "profile debug: off, so it is not in the list". Beside the map four short lines: "which image?", "which command?", "which ports?", "what does it wait for?".
- **Accent:** violet behind "what does it wait for?". No blue.
- **Bubbles:**
  - an: "five services, four questions. now it is not scary."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "started is not ready: add a healthcheck"; "new code needs up -d --build"; "state, logs, settings, inside. then change one thing"; "137 and no error: ask about memory"; "down keeps the data, down -v does not".
- **Accent:** violet behind "down -v does not". No blue.
- **Bubbles:**
  - an (`think:true`): "who is next? bao just got a new laptop."

### Epilogue

#### `5-01-a-new-laptop.js`

- **Reader gets:** with Docker installed, a new laptop needs one settings file and one command to run the database, the loader and the API.
- **Caption:** "epilogue: bao has a new laptop, with git, docker and nothing else"
- **People:** bao (left, happy, with a laptop on a small table), an (right, happy), tuan far right and smaller, happy, in the background.
- **Draw:** bao's terminal, titled `homestay`: `$ cp env.example .env`, `$ docker compose up -d --build`. An arrow to a browser: address `localhost:18088/cities`, content `{"Da Lat": 58, "Da Nang": 43, "Hanoi": 44, "Hoi An": 51}`. In a corner, small and grey, the two laptops of page 1-02 with the tick and the cross, both now with a tick.
- **Accent:** violet behind `docker compose up -d --build`. Blue arrow from the terminal to the browser.
- **Bubbles:**
  - bao: "do i need python for this?"
  - an: "no. it is in the box."
  - tuan (`think:true`): "it works on every machine."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free Docker course is where you type these commands yourself.
- **Caption:** "the end" by hand at about 130px, then "reading about it is not enough. run it." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with two lines: `$ cd learn_docker`, `$ uv run docker-learn`. Under it, 50px: "the course: docker", then "marklearndata.com/courses/#docker" on its own line (the full link is https://marklearndata.com/courses/#docker), then in grey "10 stages, mac and windows (WSL). the page shows how to install it."
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every command and output with this brief, character by character: quotes, braces, dashes, dots,
colons, spaces. Check that YAML indents line up. Count the violet swipes (one at most) and blue marks
(one at most). Re-render until clean (usually two passes).

## Build the PDF

Only after all 48 pages are done and checked:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/docker/images pdfs/docker-comic.pdf
```

It binds every PNG in `comics/docker/images/` in file-name order. After adding or removing a page, also
update the `<img>` list in `comics/docker/index.html`.
