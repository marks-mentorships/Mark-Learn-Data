# Comic brief: "streaming, drawn"

A 48-page comic for the course "Learn streaming". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The commands, outputs
and numbers come from the course, or were run on the course's own versions: Redpanda v26.3.2 (with
its `rpk` tool), the Python package `confluent-kafka` 2.16.2, and DuckDB 2.0.1. Copy them exactly,
do not improvise.

## Files

- Page scripts: `comics/streaming/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/streaming/src/2-03-hot-key.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/streaming/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/streaming/images/2-03-hot-key.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Work in the worktree you were given, not in the main checkout. Render only your own files, with
  Node 22 (the default `node` is 18, which Playwright refuses):

```sh
# run from the root of your worktree
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/streaming/src/2-*.js
```

  The npm packages are already installed in this worktree's `tools/`. Do not run npm again.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.
  `comics/analytics-stack/src/2-06-why-a-warehouse.js` shows how to draw small tables.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output.
- `cyl(x,y,w,h)` draws a storage cylinder.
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
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a big window or
   diagram, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, table and column names, city names
   in data and anything a program prints keep their real casing. Smallest text 38px. Captions 60 to
   70px, bubbles 44 to 52px, code and terminal text 38 to 46px.
6. Real data on screens and papers: draw the rows, numbers and code. They must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic:

11. The prompt is a plain `$ ` in front of what a person types. Lines without `$` are output.
12. The handwriting font is not monospaced. For output with columns, place each column with its own
    `text()` call at a fixed x. Do not line columns up with spaces.
13. At 38px a line of 68 characters is about 1100px wide; keep a code or terminal line under 75
    characters. Break long lines only where this brief breaks them.
14. **How to draw a log.** One partition is a horizontal row of square boxes, oldest on the left.
    The offset (0, 1, 2 ...) is written small under each box. New boxes join on the right. Never draw
    a box being taken out by a reader. The same drawing is used on every page, so chapters look alike.
15. **How to draw an event.** Never the full JSON on one line: it is about 250 characters. Use one of
    three forms: the paper of block A (all fields, one per line), the card (a small box with three
    lines: `evt-0004`, `booking_created`, `1116`), or the short form that ends in `...`, as given.
16. **How to draw a crash.** A lightning bolt made with `line`, and a hand-drawn cross. A bookmark
    (a ribbon shape) is always a committed offset. Draw ticks, crosses and lightning with `line` or
    `curve`, not with special characters or emoji.
17. All event times are UTC, as in the data. Write "utc" once on a page that shows clock times. Hanoi
    is 7 hours ahead: 09:00 utc is 16:00 in hanoi. So never call these times "morning in hanoi".
18. Two counts are easy to mix up. **392** is deliveries: messages in the topic, repeats included.
    **373** is different events. Use the word that this brief uses next to the number.
19. Code uses straight quotes (`'` and `"`). Bubbles and captions may use `\u2019`.
20. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for an.
21. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** After the analytics stack comic. The company has a warehouse, models and dashboards. Every
night a job copies the app's `bookings` table. That worked for a long time. Now linh wants numbers
that are "real time", and bao wants hosts to hear about a cancellation at once. A copy that is made
once a night cannot do that. So tuan changes the app: it sends out an event for every booking, every
payment and every cancellation. an has to learn how to catch them.

**The practice setup.** Be honest about it. an does not touch the live app. tuan recorded the events of one
stretch of work, 2 march 2026 from 09:01 to 11:18 utc: 200 bookings. The broker runs on an's laptop in
Docker, and a copy of the app replays the same events into it. So an can break things, start again, and get
the same numbers.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Knows SQL and basic Python. Learns every idea on the page. |
| tuan | engineer | Built the app and its producer. The calm guide. Short, dry sentences. |
| linh | founder | Wants "real time". Not technical. Learns to say what she needs it for. |
| hoa | marketing lead | Reads revenue. Finds numbers that are too high. Has a meeting every monday. |
| bao | sales lead | Talks to the hosts. Needs cancellations at once. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *every change, written down* (course stages 0 to 2). an learns what an event is, starts a broker, reads its
   log, and sends events that really arrive.
2. *many readers, one log* (stages 3 to 5). The events are there, so now an reads them: keys keep a booking in
   order, a loop reads, a group shares the work, and a bookmark remembers the place.
3. *nothing lost, nothing twice* (stages 6 and 7). an loads the events into a table. Then the laptop dies in the
   middle, and the table is wrong. an fixes the order of the steps and makes repeats harmless.
4. *when did it happen?* (stages 8 and 9). Some events arrive late. an counts by the time things happened, learns
   when a nightly batch is the better answer, and puts the whole pipeline together.

Epilogue: a guest cancels, and the host knows seconds later. linh's dashboard still updates once a day, and that is fine.

## Sample data

All of it is the course's data, except the old booking 44 of the first comic, which appears once (1-10).
Amounts are Vietnamese dong (VND). Do not mix in other data of the first comic.

### Block A: one event, in full

One field per line. This is the paper form.

```
{
  "event_id": "evt-0002",
  "event_type": "booking_created",
  "booking_id": 1105,
  "user_id": 76,
  "listing_id": 26,
  "city": "Hanoi",
  "amount": 3600000,
  "event_time": "2026-03-02T09:01:08Z",
  "received_at": "2026-03-02T09:01:10Z"
}
```

`event_time`: when it happened. `received_at`: when the server got it.
Three event types: `booking_created`, `booking_paid`, `booking_cancelled`.

### Block B: events used by name

| event_id | event_type | booking_id | city | amount | event_time | received_at |
| --- | --- | --- | --- | --- | --- | --- |
| evt-0002 | booking_created | 1105 | Hanoi | 3600000 | 09:01:08 | 09:01:10 |
| evt-0004 | booking_created | 1116 | Hanoi | 1050000 | 09:03:31 | 09:03:32 |
| evt-0011 | booking_paid | 1116 | Hanoi | 1050000 | 09:08:33 | 09:08:33 |
| evt-0014 | booking_created | 1020 | Hanoi | 1350000 | 09:10:20 | **09:26:49** |
| evt-0018 | booking_paid | 1020 | Hanoi | 1350000 | 09:11:22 | 09:13:58 |
| evt-0061 | booking_paid | 1181 | Hanoi | 1200000 | 09:25:56 | **09:40:51** |
| evt-0069 | booking_paid | 1096 | Hanoi | 2400000 | 09:29:04 | 09:29:05, and again 09:29:24 |
| evt-0193 | booking_paid | 1044 | Hoi An | 1400000 | 10:09:19 | not shown |
| evt-0373 | booking_cancelled | 1090 | Hanoi | not shown | 11:18:36 | 11:18:39 |

- **1116** is the normal booking: created, then paid.
- **1020** is the out-of-order booking: its paid event arrives before its created event.
- **1096** is the repeat: the app sent evt-0069 twice, with the same event_id.
- **1181** is the late payment. **1090** (listing 28) is the last event of the day, and it is a cancellation.

The first 12 deliveries, in order of arrival: evt-0002, evt-0003, evt-0001, evt-0004, evt-0005, evt-0005,
evt-0006, evt-0007, evt-0009, evt-0010, evt-0011, evt-0012.

### Block C: the counts

| | Different events | Deliveries (with repeats) |
| --- | --- | --- |
| all | 373 | 392 |
| booking_created | 200 | 211 |
| booking_paid | 148 | 154 |
| booking_cancelled | 25 | 27 |

19 events were delivered twice. 200 bookings, numbers 1001 to 1200.

How long after `event_time` the 373 events arrived: 320 within 3 seconds; 39 after 30 seconds to 4 minutes;
14 after 10 to 23 minutes (the phone was offline).

### Block D: the topic `bookings`, chapter 1

Three partitions. tuan's first version of the app deals the events out in turn: partition 0, 1, 2, 0, 1, 2.

```
$ ./rpk topic describe bookings -p
```

| PARTITION | HIGH-WATERMARK |
| --- | --- |
| 0 | 131 |
| 1 | 131 |
| 2 | 130 |

(The real output has more columns. Draw only these two and add a grey "..." after them.)
First boxes: partition 0 holds evt-0002, evt-0004, evt-0006, evt-0010 at offsets 0 to 3. Partition 1 holds
evt-0003, evt-0005, evt-0007, evt-0011. Partition 2 holds evt-0001, evt-0005, evt-0009, evt-0012.

### Block E: the topic `bookings`, from page 2-02 on

tuan makes the topic again and replays the events, now with `booking_id` as the key. Three partitions again.
The app's producer has one extra setting, which page 2-04 explains:

```python
producer = Producer({
    "bootstrap.servers": "127.0.0.1:19092",
    "partitioner": "murmur2_random",
})
```

| Partition | Messages (high watermark) |
| --- | --- |
| 0 | 142 |
| 1 | 130 |
| 2 | 120 |

Where the named events are: 1116 in partition 2 (created at offset 0, paid at offset 3). 1020 in partition 0
(paid at offset 7, created at offset 18). 1096's evt-0069 in partition 1, at offsets 28 and 29.
The message timestamp is the event's `received_at`.

### Block F: the group `revenue`

```
$ ./rpk group describe revenue
```

| PARTITION | CURRENT-OFFSET | LOG-END-OFFSET | LAG |
| --- | --- | --- | --- |
| 0 | 142 | 142 | 0 |
| 1 | 60 | 130 | 70 |
| 2 | 13 | 120 | 107 |

Above the table: `TOTAL-LAG   177`. Draw only these columns.

### Block G: `raw_events` in the DuckDB file `bookings.duckdb`

Columns: `event_id, event_type, booking_id, city, amount, event_time, kafka_partition, kafka_offset`.
392 rows after a clean load. Pages draw only some columns. The first rows of partition 0:

| event_id | booking_id | amount | kafka_partition | kafka_offset |
| --- | --- | --- | --- | --- |
| evt-0002 | 1105 | 3600000 | 0 | 0 |
| evt-0007 | 1110 | 1050000 | 0 | 1 |
| evt-0010 | 1028 | 800000 | 0 | 2 |

Paid revenue by city, from `raw_events`:

| city | every row | each event once |
| --- | --- | --- |
| Hanoi | 150,900,000 | 142,900,000 |
| Hoi An | 39,400,000 | 33,800,000 |
| Hue | 26,800,000 | 26,200,000 |
| Da Nang | 24,500,000 | 24,500,000 |
| total | 241,600,000 | 227,400,000 |

### Block H: what a crash does to the table

The loader reads batches of 100. The laptop dies in the 2nd batch, then the loader starts again and
reads to the end. Four versions of the loader:

| Loader | Rows at the end | What happened |
| --- | --- | --- |
| commit the offset, then write | 292 | one batch of 100 is lost |
| write, then commit the offset | 492 | one batch of 100 is there twice |
| write with a primary key, then commit | 373 | every event once |
| offset saved in the same DuckDB transaction | 392 | every delivery once |

A clean load without a crash gives 392 rows, or 373 with the primary key.

### Block I: windows

Events per 30-minute window, of the 373 different events:

| window (utc) | happened | received |
| --- | --- | --- |
| 09:00 | 73 | 72 |
| 09:30 | 91 | 90 |
| 10:00 | 96 | 94 |
| 10:30 | 95 | 96 |
| 11:00 | 18 | 21 |

Paid revenue per 30-minute window, by event time, each event once:

| window (utc) | revenue |
| --- | --- |
| 09:00 | 30,000,000 |
| 09:30 | 42,650,000 |
| 10:00 | 59,700,000 |
| 10:30 | 61,950,000 |
| 11:00 | 33,100,000 |

At 09:40:51, when evt-0061 arrives, only two windows exist yet. 09:00 goes from 28,800,000 to 30,000,000.
09:30 is still filling up and stands at 10,700,000. Page 4-07 shows that moment.

Late events with **15-minute** windows, of 373: allowed lateness 0 minutes: 20 late. 5 minutes: 10 late. 30 minutes: 0 late.

### Block J: names

- Topics: `hello-stream`, `prices`, `bookings`, `bookings-test` (an's own playground, one partition),
  `bookings-test.dlq`, `bookings.rejected`, `new-bookings`, `new-payments`, `rehearsal`, `rehearsal.dlq`.
- Groups: `revenue` and `alerts` in chapter 2, `loader` in chapter 3.
- Files: `send.py`, `load.py`, `bookings.duckdb`.
- `./rpk` is a small script that runs Redpanda's command-line tool inside the container.
- Address of the broker for programs on the laptop: `127.0.0.1:19092`.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about streaming: events that arrive one by one and are written down in order.
- **Caption:** no `cCaption`. Title by hand, about 120px: "streaming," and "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), pose `point` at the newest box, mood happy.
- **Draw:** a small phone at the left edge. From it, a long row of boxes runs across the page and slightly down to the right, numbered 0 to 9 underneath. Small words in some boxes: "booked", "paid", "booked", "cancelled". The last box on the right is just landing, with two motion lines. The row goes off both edges a little, so it looks endless.
- **Accent:** violet behind the newest box. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. now everybody wants the numbers sooner."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "reads the events"; tuan / engineer / "sends the events"; linh / founder / "wants it live"; hoa / marketing lead / "reads revenue"; bao / sales lead / "calls the hosts".
- **Draw:** below the row, a contents box with four lines: "1  every change, written down", "2  many readers, one log", "3  nothing lost, nothing twice", "4  when did it happen?".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - linh: "can i see bookings as they happen?"
  - an: "we copy the table once a night. so, no."

### Chapter 1: every change, written down (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about writing down every change as an event, in a log.
- **Caption:** `cChapter('chapter 1', 'every change, written down', 'an gets events instead of a nightly copy')`.
- **People:** none.
- **Draw:** left, a moon over one small table: "once a night". Right, a phone that drops small boxes one after another into a row: "as it happens".
- **Accent:** no extra violet. The arrow from the phone to the row may be blue.
- **Bubbles:** none.

#### `1-02-table-or-stream.js`

- **Reader gets:** a table row holds only the latest state, while a stream keeps every change that led to it.
- **Caption:** "a table says how things are now. a stream says everything that happened."
- **People:** linh (left, happy), tuan (right, neutral).
- **Draw:** top, "the app's table": one row with header `id | user_id | listing_id | status`, values `1116 | 3 | 40 | paid`. Below, "the stream": two event cards in a row, with times under them: `evt-0004 booking_created 1116` at "09:03:31 utc" and `evt-0011 booking_paid 1116` at "09:08:33 utc". An arrow from the stream up to the table, labelled "you can rebuild the table from this". A crossed-out grey arrow the other way.
- **Accent:** violet behind the word `paid` in the table. The arrow up is blue.
- **Bubbles:**
  - linh: "when did they pay?"
  - tuan: "the table forgot. an event is a fact with a time."

#### `1-03-app-broker-reader.js`

- **Reader gets:** the app writes to a broker and readers read from it, so nobody has to wait for anybody else.
- **Caption:** "tuan's app does not call an. it hands every event to a broker in the middle."
- **People:** tuan (left, under the app), an (right, under the readers).
- **Draw:** three parts from left to right. A phone, "the app: producer". A box "the broker" with a row of numbered boxes inside; by hand on the box "Redpanda", and in grey "speaks the Kafka protocol". Two small programs on the right, "alerts" and "revenue table", label "readers: consumers", each with its own arrow to a different box in the row. The "alerts" program is asleep (zzz).
- **Accent:** violet behind "the broker". No blue.
- **Bubbles:**
  - an: "what if my program is asleep?"
  - tuan: "the app does not notice. the events wait for you."

#### `1-04-start-the-broker.js`

- **Reader gets:** one Docker command starts a broker on your own laptop, and rpk creates a topic, sends a message and reads it back.
- **Caption:** "an starts a broker on the laptop and says hello."
- **People:** an (happy).
- **Draw:** a tall terminal with these lines and nothing else:
  `$ docker compose up -d --wait`,
  `Container streaming-redpanda Healthy`,
  `$ ./rpk topic create hello-stream`,
  `$ echo "hello" | ./rpk topic produce hello-stream`,
  `$ ./rpk topic consume hello-stream -n 1 -f '%p %o %v\n'`,
  `0 0 hello`.
  Labels on the right: "start it", "make a topic: a named list of messages", "send one line", "read one back". Three small labels at the last line: "partition", "offset", "value". A note at the bottom: "programs on this laptop use the address 127.0.0.1:19092". Grey: "some output is left out here" and "docker compose stop keeps the data. docker compose down -v deletes it."
- **Accent:** violet behind `0 0 hello`. No blue.
- **Bubbles:**
  - an: "one message in, one message out."

#### `1-05-the-log.js`

- **Reader gets:** a topic is split into partitions, each partition is a log, and an offset is a message's place in it.
- **Caption:** "a topic is a log. new messages go at the end, and nothing in the middle changes."
- **People:** tuan (`point` at the end of partition 0).
- **Draw:** the topic `bookings` as three rows, "partition 0", "partition 1", "partition 2", with offsets 0 to 3 under the first boxes, the event ids of block D inside them (`evt-0002` and so on), then "...", then the last box: 130, 130, 129. After the last box of partition 0, a dashed empty box labelled "next message: offset 131 = the high watermark". Below, a small terminal with `$ ./rpk topic describe bookings -p` and the table of block D. Grey note: "131 + 131 + 130 = 392 messages".
- **Accent:** violet behind `evt-0010` (partition 0, offset 3). Blue arrow to the dashed box.
- **Bubbles:**
  - tuan: "every message has an address: topic, partition, offset."

#### `1-06-reading-removes-nothing.js`

- **Reader gets:** reading a message does not remove it, so many readers can read the same log at their own speed.
- **Caption:** "an reads the first messages. then reads them again. they are still there."
- **People:** an (left, happy), bao (right, unsure).
- **Draw:** one log, partition 0, boxes 0 to 9. Two readers under it, drawn as small arrows pointing up at different boxes: "alerts" at 8 and "revenue" at 3. Below, two small pictures side by side: "a queue": a box is taken out and the row has a hole, crossed out in grey; "a log": the row is whole and an eye looks at it. Then one line: "high watermark before reading: 131. after reading: 131."
- **Accent:** violet behind the second "131". No blue.
- **Bubbles:**
  - bao: "if you read it, can i still read it?"
  - an: "yes. reading moves me, not the message."

#### `1-07-what-a-topic-forgets.js`

- **Reader gets:** a topic either deletes old messages after a time limit, or keeps at least the newest message for each key.
- **Caption:** "a log cannot grow forever. you choose what it forgets."
- **People:** an (left, `think`, unsure), tuan (right, neutral).
- **Draw:** two logs. Top, "delete: forget what is old": boxes 0 to 7, the first three crossed out, and the note "offsets do not start again at 0". Below that log, a wide terminal: `$ ./rpk topic alter-config bookings --set retention.ms=1209600000` on one line, and the label "14 days. redpanda's default is 7". Bottom, "compact: keep the newest per key", topic `prices`, three boxes: offset 0 `2: 900000`, offset 1 `8: 1600000`, offset 2 `2: 950000`; box 0 crossed out; grey notes: "key = listing, value = price" and "it happens later, in the background".
- **Accent:** violet behind "14 days". No blue.
- **Bubbles:**
  - an: "if my reader is broken for eight days, a week is too short."
  - tuan: "right. retention is your time to fix a bug."

#### `1-08-flush.js`

- **Reader gets:** produce() only puts a message in a queue in memory, and flush() waits until the broker has it.
- **Caption:** "an writes a first producer. it says done. the topic is empty."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** top, an editor `send.py` with:
  `for booking_id in (1105, 1106, 1107):`,
  `    value = json.dumps({"booking_id": booking_id}).encode()`,
  `    producer.produce("bookings-test", value=value)`,
  `producer.flush()` (this last line written in as if just added, with a small arrow),
  `print("done")`.
  Middle, a picture: "your program" box holding "a queue in memory" with three envelopes, an arrow labelled "in the background" to "the broker". Below, what it printed without flush: `done`, then `Producer terminating with 3 messages (60 bytes) still in queue or`, `transit: use flush() to wait for outstanding message delivery`.
- **Accent:** violet behind `producer.flush()`. No blue.
- **Bubbles:**
  - an: "it said done!"
  - tuan: "your program was done. the messages were still in its pocket."

#### `1-09-delivery-reports.js`

- **Reader gets:** a delivery report is how your program learns that the broker stored or refused a message.
- **Caption:** "one letter wrong in the topic name. nothing crashes, and nothing arrives."
- **People:** an (right, unsure).
- **Draw:** an editor with the callback:
  `def on_delivery(err, msg):`,
  `    if err:`,
  `        print(f"refused: {err}")`,
  `producer.produce("bokings", value=value, on_delivery=on_delivery)`,
  `producer.flush()`.
  Circle the typo `bokings`. Below, a terminal: `$ python send.py`, then in grey "(30 seconds later)", then `refused: KafkaError{code=UNKNOWN_TOPIC_OR_PART,val=3,` / `str="Broker: Unknown topic or partition"}`. Beside it a small receipt with two boxes to tick: "stored" and "refused", refused ticked. Grey note: "one report per message, during poll() or flush()".
- **Accent:** violet behind `refused:` in the terminal. The circle around `bokings` is blue.
- **Bubbles:**
  - an: "without this function i would never have known."

#### `1-10-a-good-event.js`

- **Reader gets:** a good event is a fact with an id, a type, a time and its data, and a bad one goes to a separate topic with a reason.
- **Caption:** "tuan's first try at an event was hard to use. they fix it together, before it is sent."
- **People:** an (left, neutral), tuan (right, happy).
- **Draw:** left, a crumpled paper "before": `{"type": "update", "id": 44, "time": "5pm"}` broken over three lines, with grey questions around it: "update what?", "which 44?", "5pm where?". Right, a clean paper "after" with one field per line: `"event_id": "evt-0193"` label "to spot repeats"; `"event_type": "booking_paid"` label "a fact, in the past"; `"booking_id": 1044` label "which booking"; `"city": "Hoi An"`; `"amount": 1400000`; `"event_time": "2026-03-02T10:09:19Z"` label "when it happened, in utc". Below, a small fork: a gate "check" with two exits, "good" to the topic `bookings`, and "bad" to the topic `bookings.rejected`, where the crumpled paper has a tag `reason: missing event_id`.
- **Accent:** violet behind `"event_id": "evt-0193"`. No blue.
- **Bubbles:**
  - an: "booking 44? i remember that one. but what happened to it?"
  - tuan: "fine. facts, not hints."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "an event is a fact with a time"; "a topic is a log. reading removes nothing"; "an address is topic, partition, offset"; "retention is your time to fix a bug"; "flush, and read the delivery report".
- **Accent:** violet behind "reading removes nothing". No blue.
- **Bubbles:**
  - an (`think:true`): "the events are in there. now i want them in order."

### Chapter 2: many readers, one log (stages 3 to 5)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about reading a topic: in order, together, and from the right place.
- **Caption:** `cChapter('chapter 2', 'many readers, one log', 'the events are there. an has to read them')`.
- **People:** none.
- **Draw:** three short logs stacked like shelves, and three small readers under them, each with a bookmark ribbon at a different box.
- **Accent:** no extra violet. One bookmark may be blue.
- **Bubbles:** none.

#### `2-02-key-keeps-order.js`

- **Reader gets:** order is only promised inside one partition, and messages with the same key go to the same partition, as long as the hash and the partition count stay the same.
- **Caption:** "order is a promise inside one partition only. so all events of a booking need the same one."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** two rows of three partitions. Top, "dealt out in turn": card `created 1116` in partition 0 at offset 1, card `paid 1116` in partition 1 at offset 3, and a reader with a question mark: "which came first?". Bottom, "key = booking_id": both cards in partition 2, `created` at offset 0 and `paid` at offset 3, other boxes empty and grey. Between them the line of code, broken over two lines: `producer.produce("bookings",` / `    key=str(event["booking_id"]).encode(), value=value)`. Grey note: "same key, same partition".
- **Accent:** violet behind `key=str(event["booking_id"]).encode()`. No blue.
- **Bubbles:**
  - an: "paid before it was booked?"
  - tuan: "give each event a key. i will send them all again."

#### `2-03-hot-key.js`

- **Reader gets:** a key with few values fills one partition, so choose an id that has many values and must stay in order.
- **Caption:** "an tries the city as the key. one partition gets most of the work."
- **People:** an (right, unsure).
- **Draw:** two bar charts of the 392 messages in 3 partitions, bars as stacks of boxes. Left, "key = city": partition 0: 44 (Da Nang), partition 1: 92 (Hoi An, Hue), partition 2: 256 (Hanoi). The tall bar sweats a little. Right, "key = booking_id": 142, 130, 120. Under the left chart: "only 4 cities. more partitions would not help: one key stays in one partition". Under the right chart: "200 bookings, spread out".
- **Accent:** violet behind the bar 256. No blue.
- **Bubbles:**
  - an: "ask first: which events must stay in order together? that id is the key."

#### `2-04-hash-and-partitions.js`

- **Reader gets:** a key's partition is the remainder of its hash divided by the partition count, so changing the hash or the count can move a key.
- **Caption:** "how does a key find its partition? a small sum, with two ways to break it."
- **People:** tuan (left, neutral), an (right, `think`, unsure).
- **Draw:** at the top, large: `partition = hash(key) % number of partitions`. Below, key `1006` goes into three machines, side by side: `murmur2 % 3` gives 2; `murmur2 % 6` gives 5; `CRC32 % 6` gives 0. Under the middle one: "you added partitions: old messages stay, new ones go here". Under the third: "another program with another hash". Below in grey: "java and rpk use murmur2. python's confluent-kafka uses CRC32, unless you set this:" and the line `"partitioner": "murmur2_random"`. Last grey note: "you can add partitions, never remove them".
- **Accent:** violet behind `"partitioner": "murmur2_random"`. No blue.
- **Bubbles:**
  - an: "same key, three different places."
  - tuan: "so agree on the hash and the count before you start."

#### `2-05-the-poll-loop.js`

- **Reader gets:** a consumer is a loop that asks for a message and handles three answers: nothing yet, an error, or a message.
- **Caption:** "now an writes a reader. every reader is the same loop: ask, look, work, ask again."
- **People:** an (right, happy).
- **Draw:** left, an editor:
  `while True:`,
  `    msg = consumer.poll(1.0)`,
  `    if msg is None:`,
  `        continue`,
  `    if msg.error():`,
  `        raise KafkaException(msg.error())`,
  `    event = json.loads(msg.value())`,
  `    counts[event["event_type"]] += 1`.
  Right or below, the loop as a circle with a fork of three ways: "nothing came in time: go round", "something is wrong: stop and look", "a message: decode it, use it". At the bottom a scoreboard, "after 392 messages": created 211, paid 154, cancelled 27. Grey note: "a new group starts at the end by default. set auto.offset.reset to earliest to read the old messages".
- **Accent:** violet behind `consumer.poll(1.0)`. No blue.
- **Bubbles:**
  - an: "nothing yet is not an error. it is just quiet."

#### `2-06-poison-message.js`

- **Reader gets:** one message that cannot be read must not stop the stream: put it aside in a dead letter queue and go on.
- **Caption:** "tuan sends one broken message to the test topic. an's reader stops, restarts, and stops again."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** the log of `bookings-test`: three normal cards and one card with a spiky outline that says `not json at all`. Under the spiky card: `Expecting value: line 1 column 1 (char 0)`. An editor with the fix:
  `try:`,
  `    event = json.loads(msg.value())`,
  `except ValueError as e:`,
  `    producer.produce("bookings-test.dlq", value=msg.value(),`,
  `                     headers=[("error", str(e))])`,
  `    continue`.
  An arrow from the spiky card down to a small tray labelled `bookings-test.dlq`, "dead letter queue: the same bytes, and the reason".
- **Accent:** violet behind the tray. The arrow to the tray is blue.
- **Bubbles:**
  - an: "one bad message, and it never gets past it."
  - tuan: "that is a poison message. put it aside, keep going."

#### `2-07-start-anywhere.js`

- **Reader gets:** because the log keeps everything, you can start reading at an exact offset or at a moment in time.
- **Caption:** "bao asks what happened from ten o'clock on. an does not have to read it all."
- **People:** bao (left, neutral), an (right, happy).
- **Draw:** three logs, partitions 0 to 2, with one vertical dashed line through them labelled "10:00 utc". It cuts partition 0 at offset 59, partition 1 at offset 61, partition 2 at offset 53: write the three offsets at the line. Right of the line: "219 deliveries from here on". Below, two notes with code. "from a time": `consumer.offsets_for_times([...])` and grey "gives the first offset at or after that time, for each partition". "from an address": `$ ./rpk topic consume bookings -p 0 -o 7 -n 1 -f '%p %o %v\n'` and its output `0 7 {"event_id": "evt-0018", ...`.
- **Accent:** violet behind "10:00 utc". No blue.
- **Bubbles:**
  - bao: "only since ten, please."
  - an: "one look-up, three offsets, and i start there."

#### `2-08-consumer-groups.js`

- **Reader gets:** readers with the same group id share the partitions, and every other group still gets every message.
- **Caption:** "one reader is slow. two readers with the same group name share the work."
- **People:** an (left, happy), hoa (right, unsure).
- **Draw:** in the middle the topic `bookings` with partitions 0, 1, 2. Left, a circle "group: revenue" with two small programs: one has lines to partitions 0 and 1, the other to partition 2. Right, a circle "group: alerts" with one program and lines to all three. Below, a small third picture: "four readers, three partitions": three have one partition each, and one sits and waits. Label: "one waits: a partition has one reader per group". Grey note: "a reader leaves? its partitions are dealt again".
- **Accent:** violet behind "group: revenue". No blue.
- **Bubbles:**
  - hoa: "does the alerts group take messages away from revenue?"
  - an: "no. each group gets them all."

#### `2-09-the-bookmark.js`

- **Reader gets:** a committed offset is the group's saved bookmark, and it points at the next message to read.
- **Caption:** "an stops the reader for lunch. how does it know where to go on?"
- **People:** tuan (left, neutral), an (right, happy, with a cup).
- **Draw:** partition 1 as a log, boxes around offset 57 to 63 with "..." on both sides. A bookmark ribbon at box 60: "committed: 60 = the next one to read". Boxes 57 to 59 have a tick. The bookmark is drawn on a line to a small broker box: "kept on the broker, per group and partition". Below, an editor with two lines: `"enable.auto.commit": False,` and `consumer.commit(asynchronous=False)`, label "save the place after the work". Grey note: "by default this client commits every 5 seconds, finished or not".
- **Accent:** violet behind the bookmark. No blue.
- **Bubbles:**
  - an: "it is a bookmark, and i decide when to move it."
  - tuan: "remember that. it matters when things break."

#### `2-10-lag.js`

- **Reader gets:** lag is how many messages a group still has to read, and if the code was wrong you can move the bookmark back.
- **Caption:** "after lunch an checks how far behind the group is."
- **People:** an (left, neutral), linh (right, unsure).
- **Draw:** a terminal with `$ ./rpk group describe revenue`, `TOTAL-LAG   177` and the table of block F. Next to it the sum for partition 1: "130 - 60 = 70". Under it, two small line sketches: "up and down again: normal" and "only up: too slow, or stuck". At the bottom a second small terminal: `$ ./rpk group seek revenue --to start`, label "found a bug? stop the readers, move the bookmark back, read again".
- **Accent:** violet behind the `LAG` column. No blue.
- **Bubbles:**
  - linh: "is 177 bad?"
  - an: "not if it shrinks. it is bad if it only grows."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "same key, same partition, in order"; "ask, look, work, ask again"; "bad message? put it aside with a reason"; "same group: share. other group: everything again"; "lag = the end of the log minus the bookmark".
- **Accent:** violet behind "same key, same partition". No blue.
- **Bubbles:**
  - an (`think:true`): "i can read it all. now, put it in a table."

### Chapter 3: nothing lost, nothing twice (stages 6 and 7)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about loading a topic into a table without losing or doubling rows, even after a crash.
- **Caption:** `cChapter('chapter 3', 'nothing lost, nothing twice', 'an loads the events into a table')`.
- **People:** none.
- **Draw:** left a short log, right a cylinder "bookings.duckdb", between them a laptop with a lightning bolt over it.
- **Accent:** no extra violet. The lightning may be blue.
- **Bubbles:** none.

#### `3-02-topic-to-table.js`

- **Reader gets:** a sink writes a batch of messages into a raw table in one transaction, and keeps each message's address in the row.
- **Caption:** "an writes a loader. it takes 100 messages at a time and writes them together."
- **People:** an (left, happy).
- **Draw:** the log on the left, an arrow through a box "100 messages, one transaction", into a table `raw_events` with the three rows of block G and "...". Label at the last two columns: "the address in the topic: find the original, spot a missing row". Below, an editor `load.py`:
  `con.execute("BEGIN")`,
  `con.executemany("INSERT INTO raw_events VALUES (...)", rows)`,
  `con.execute("COMMIT")`.
  Grey notes: "one transaction per row is slower" and "raw_events: 392 rows, exactly what arrived".
- **Accent:** violet behind the columns `kafka_partition` and `kafka_offset`. No blue.
- **Bubbles:**
  - an: "every row knows where it came from."

#### `3-03-latest-status.js`

- **Reader gets:** the raw table keeps every message, and a view on top shows the newest event of each booking.
- **Caption:** "nobody wants to read 392 raw rows. so an builds a view on top."
- **People:** an (left, happy), bao (right, happy).
- **Draw:** bottom layer, a wide box `raw_events`, "392 rows: what arrived". On top of it a smaller box `booking_status`, "200 rows: one per booking". Between them the SQL:
  `CREATE OR REPLACE VIEW booking_status AS`,
  `SELECT booking_id, city, amount,`,
  `       event_type AS status, event_time AS updated_at`,
  `FROM raw_events`,
  `QUALIFY row_number() OVER (`,
  `  PARTITION BY booking_id ORDER BY event_time DESC) = 1`.
  Next to the view, two rows with header `booking_id | status`: `1105 | booking_paid`, `1058 | booking_cancelled`. Label at `= 1`: "keep only the newest".
- **Accent:** violet behind the `QUALIFY row_number()` line. No blue.
- **Bubbles:**
  - bao: "is 1058 still coming?"
  - an: "no, cancelled. one row per booking, always the newest."

#### `3-04-repeats-inflate.js`

- **Reader gets:** an event can be delivered twice, so count each event_id once before you add up money.
- **Caption:** "hoa is happy about the revenue. an is not so sure."
- **People:** hoa (left, happy), an (right, unsure).
- **Draw:** two rows from `raw_events`, with header `event_id | booking_id | amount | kafka_offset`: `evt-0069 | 1096 | 2400000 | 28` and `evt-0069 | 1096 | 2400000 | 29`. A bracket: "one payment, sent twice: the app tried again". Below, two totals: "every row: 241,600,000" crossed out, and "each event once: 227,400,000" with a tick. Under it, the SQL: `FROM (SELECT DISTINCT event_id, event_type, city, amount` / `      FROM raw_events)` / `WHERE event_type = 'booking_paid'`. Grey note: "19 of the 373 events came twice".
- **Accent:** violet behind the two equal `evt-0069`. No blue.
- **Bubbles:**
  - hoa: "241 million! best day ever."
  - an: "14 million of it is counted twice."

#### `3-05-crash-loses.js`

- **Reader gets:** if you save the bookmark before you write the rows, a crash in between loses the whole batch without any error.
- **Caption:** "the laptop dies in the middle of a batch. an starts the loader again. 100 rows are missing."
- **People:** an (right, unsure).
- **Draw:** a timeline from left to right: "1 move the bookmark", lightning, "2 write the rows" crossed out in grey. Below, a log in blocks of 100: first block ticked "written", second block empty "bookmark says: done. table says: nothing", the rest ticked. A sign: "292 rows of 392. lag: 0. no error". Label at the bottom: "at most once".
- **Accent:** violet behind "292 rows of 392". No blue.
- **Bubbles:**
  - an: "the bookmark went past rows i never wrote."

#### `3-06-crash-repeats.js`

- **Reader gets:** if you write the rows first and save the bookmark last, a crash repeats a batch but loses nothing.
- **Caption:** "an swaps the two steps and pulls the plug again. now nothing is missing, but something is there twice."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** the same timeline as 3-05 with the steps swapped: "1 write the rows", lightning, "2 move the bookmark" crossed out, then "after the restart: write the rows again". Below, the log in blocks of 100: the second block is written twice, drawn as two layers. A sign: "492 rows. all 373 events are there". Label: "at least once". A small two-line editor: `con.execute("COMMIT")` then `consumer.commit(asynchronous=False)`, label "rows first, bookmark last".
- **Accent:** violet behind "rows first, bookmark last". No blue.
- **Bubbles:**
  - tuan: "you can remove a repeat. you cannot invent a lost row."
  - an: "so repeat it is. then i make repeats harmless."

#### `3-07-write-twice-store-once.js`

- **Reader gets:** with the event_id as primary key, writing the same event again changes nothing.
- **Caption:** "how do you make a repeat harmless? let the table recognise it."
- **People:** an (right, happy).
- **Draw:** a door to a table with a guard list "seen: evt-0002, evt-0007, evt-0010 ...". Two identical cards `evt-0069 booking_paid 1096`: the first walks in, the second is politely stopped: "already here". Below, an editor:
  `CREATE TABLE events (event_id VARCHAR PRIMARY KEY, ...)`,
  `INSERT INTO events VALUES (...)`,
  `ON CONFLICT DO NOTHING`.
  A sign: "after a crash and a restart: 373 rows. each event once". Grey note: "doing it twice = doing it once. the word for this is idempotent".
- **Accent:** violet behind `ON CONFLICT DO NOTHING`. No blue.
- **Bubbles:**
  - an: "crash as often as you like. it stays 373."

#### `3-08-old-news-must-not-win.js`

- **Reader gets:** the last event to arrive is not always the newest, so update a row only when the incoming event is newer.
- **Caption:** "bao wants a table with the status right now. booking 1020 was paid, but the table says created."
- **People:** bao (left, unsure), an (right, neutral).
- **Draw:** two cards coming in, in order of arrival: first `evt-0018 booking_paid 1020`, "happened 09:11:22, arrived 09:13:58"; then `evt-0014 booking_created 1020`, "happened 09:10:20, arrived 09:26:49". Label: "utc. the phone was offline". Below, the table `status_now` with one row `1020 | booking_paid | 09:11:22`, and the second card bouncing off it. The SQL:
  `INSERT INTO status_now VALUES (?, ?, ?)`,
  `ON CONFLICT (booking_id) DO UPDATE`,
  `SET status = excluded.status, updated_at = excluded.updated_at`,
  `WHERE excluded.updated_at > status_now.updated_at`.
  Label at `excluded`: "the row that wants to come in".
- **Accent:** violet behind the `WHERE` line. No blue.
- **Bubbles:**
  - bao: "i called a guest who had already paid."
  - an: "sorry. old news may not win any more."

#### `3-09-bookmark-in-the-table.js`

- **Reader gets:** if the rows and the bookmark are saved in one transaction of the same database, a crash undoes both or neither.
- **Caption:** "and if messages have no id at all? then put the bookmark in the same box as the rows."
- **People:** tuan (left, happy), an (right, `think`, happy).
- **Draw:** one big box "one DuckDB transaction" that holds two things: rows for `deliveries`, and a bookmark table `kafka_offsets` with header `kafka_partition | next_offset`. Around it: `BEGIN` at the top, `COMMIT` at the bottom, and a lightning bolt in the middle. Beside it, two outcomes: "crash before COMMIT: both are gone. the batch starts again" and "after COMMIT: both are saved". A sign: "after a crash and a restart: 392 rows. each delivery once". Grey note: "it keeps the 19 repeats that are in the topic. only an id can catch those".
- **Accent:** violet behind "one DuckDB transaction". No blue.
- **Bubbles:**
  - an: "they can never disagree."
  - tuan: "and at the start, the loader reads its place from the table."

#### `3-10-exactly-once.js`

- **Reader gets:** a Kafka transaction makes several messages appear together or not at all, but it stops at the edge of Kafka.
- **Caption:** "tuan's app writes to two topics. a card is refused in between. what do readers see?"
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a dashed box "a Kafka transaction" around two short logs, `new-bookings` and `new-payments`. Text beside it: "test: 10 bookings. the card for number 1005 is refused". Two small signs: "without a transaction: 10 bookings, 9 payments" and "with: 9 and 9". Card `1005` is in the first log but struck through, label "aborted: still in the log. by default, python readers skip it". The calls in order: `begin_transaction()`, `commit_transaction()` or `abort_transaction()`. Outside the box: a DuckDB cylinder and an envelope, "not covered". At the bottom, one line: "for a table: at least once + harmless repeats = counted once".
- **Accent:** violet behind the bottom line. No blue.
- **Bubbles:**
  - an: "so exactly once is about the result, not the delivery."
  - tuan: "and your table is outside. you already fixed that."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "raw table: what arrived. views: what people use"; "rows first, bookmark last"; "a primary key makes repeats harmless"; "last to arrive is not always newest"; "a kafka transaction stops at the edge of kafka".
- **Accent:** violet behind "rows first, bookmark last". No blue.
- **Bubbles:**
  - an (`think:true`): "one event came sixteen minutes late. which hour is it in?"

### Chapter 4: when did it happen? (stages 8 and 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about time: which window an event belongs to, how long to wait, and when not to stream at all.
- **Caption:** `cChapter('chapter 4', 'when did it happen?', 'the rows are right. now the clock is the problem')`.
- **People:** none.
- **Draw:** two round clocks side by side, "it happened" at about 09:10 and "it arrived" at about 09:27, with a small phone and a dotted line between them.
- **Accent:** no extra violet. The dotted line may be blue.
- **Bubbles:** none.

#### `4-02-two-clocks.js`

- **Reader gets:** event time is when something happened, and processing time is when your program saw it, and they can be far apart.
- **Caption:** "every event has two times. most of the time they are close. not always."
- **People:** an (left, happy), linh (right, unsure).
- **Draw:** a time line with ticks at 09:10, 09:15, 09:20, 09:25, 09:30 (label "utc"). For `evt-0014 booking_created 1020`: a dot at 09:10:20 "event_time: it happened", and a dot at 09:26:49 "received_at: it arrived", joined by a dashed arrow with a small phone and the words "no signal". Below, three bars for the 373 events: "within 3 seconds: 320", "30 seconds to 4 minutes: 39", "10 to 23 minutes: 14". Grey note: "received_at is the time the server wrote down. here it stands for processing time".
- **Accent:** violet behind "event_time: it happened". The dashed arrow is blue.
- **Bubbles:**
  - linh: "which one is the real time?"
  - an: "the one the guest lived through. the other is ours."

#### `4-03-tumbling-windows.js`

- **Reader gets:** a tumbling window is a fixed slice of time, and an event belongs to the slice you get by rounding its time down.
- **Caption:** "to count a stream, cut the time into equal slices. each event falls into exactly one."
- **People:** an (right, `point` at the line between two windows).
- **Draw:** a long time line, 09:00 to 10:00 utc, cut into four 15-minute boxes named 09:00, 09:15, 09:30, 09:45. Two events near a border: "09:29:59" falls into 09:15, and "09:30:00" falls into 09:30. Label: "the start is inside, the end is not". Below: "round down. in DuckDB:" and two lines of code, `time_bucket(INTERVAL 15 MINUTE, event_time)` and, in grey, `09:29:59 -> 09:15:00` (draw the arrow with `arrow`).
- **Accent:** violet behind `time_bucket(INTERVAL 15 MINUTE, event_time)`. No blue.
- **Bubbles:**
  - an: "one second later, and it is in the next box."

#### `4-04-two-answers.js`

- **Reader gets:** counting by arrival time gives a different answer than counting by event time, and event time is the one that says when things happened.
- **Caption:** "hoa asks how busy each half hour was. the two clocks do not agree."
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** the first table of block I, large, with a header "events per 30 minutes (utc)" and columns `window | happened | received`, all five rows. Two small notes under it: "received: late events slid into a later window" and "happened: the same answer every time". Grey notes: "373 different events in each column" and "received_at was written down once. a program's own clock gives new numbers on every run".
- **Accent:** violet behind the `happened` column. No blue.
- **Bubbles:**
  - hoa: "73 or 72?"
  - an: "73. count by when it happened, not when we heard."

#### `4-05-watermark.js`

- **Reader gets:** a watermark is the program's guess that it has seen everything up to a time, and it decides when a window is closed.
- **Caption:** "when is a window finished? late events may still come. an needs a rule."
- **People:** tuan (left, neutral), an (right, `think`, unsure).
- **Draw:** at the top the rule: "watermark = newest event time - allowed lateness". Below, a table for 15-minute windows with 5 minutes allowed, four rows in order of arrival, columns "event | what happens | watermark after": `09:01 | counted in 09:00 | 08:56`; `09:16 | counted in 09:15 | 09:11`; `09:14 | counted in 09:00 | 09:11`; `09:20 | counted in 09:15 | 09:15`. At the last row a stamp: "window 09:00 closes: its end, 09:15, is reached". Grey note at row three: "the watermark never goes back". Label the table "a small example".
- **Accent:** violet behind the rule. No blue.
- **Bubbles:**
  - an: "09:14 came after 09:16, and it still counts?"
  - tuan: "you allowed five minutes. so the window was open."

#### `4-06-the-price-of-waiting.js`

- **Reader gets:** the longer you wait for late events, the more complete and the slower the answer, and you must choose.
- **Caption:** "wait longer and miss less. wait longer and know later."
- **People:** linh (left, unsure), an (right, neutral).
- **Draw:** a rough balance scale: "fast" on one side, "complete" on the other. Below, three rows for the 373 events in 15-minute windows: "wait 0 minutes: 20 events too late", "wait 5 minutes: 10 too late", "wait 30 minutes: 0 too late", each with a bar of small boxes. At the bottom three small cards, "what to do with a late event": "drop it, and count it", "put it aside", "correct the window".
- **Accent:** violet behind "correct the window". No blue.
- **Bubbles:**
  - linh: "i want it fast and complete."
  - an: "then i publish early, and correct it when a late one comes."

#### `4-07-recompute-the-window.js`

- **Reader gets:** when a late event comes, compute the whole window again from the stored events instead of adding to the old total.
- **Caption:** "almost 15 minutes late, a payment comes in. an old window has to change."
- **People:** an (right, happy).
- **Draw:** card `evt-0061 booking_paid 1181`, "1,200,000 VND", "happened 09:25:56, arrived 09:40:51 (utc)". An arrow to a table `window_revenue`, header `window_start | revenue`, with only the two windows that exist at that moment: `09:00`, where 28,800,000 is crossed out and 30,000,000 stands beside it, and `09:30 | 10,700,000` with the grey note "still filling up". Below, two small panels: "add to the total: a repeat is counted again" with a cross; "compute the window again and replace the row: always right" with a tick, and the code `INSERT OR REPLACE INTO window_revenue SELECT ...`.
- **Accent:** violet behind `30,000,000`. Blue arrow from the card to the 09:00 row.
- **Bubbles:**
  - an: "same event twice, same total. it can only correct itself."

#### `4-08-batch-or-stream.js`

- **Reader gets:** stream only if a person or a program acts on the result within minutes, and otherwise a batch is cheaper and simpler.
- **Caption:** "now everybody wants everything live. an asks one question."
- **People:** an (centre, `wave`, happy), linh (left), hoa (right), `s` about 0.5.
- **Draw:** the question in a large box: "does somebody act on it within minutes?". Below, a line with a border in the middle. Left of it, "no: batch": "the dashboard linh reads at 8:00", "the monthly finance report", "two years of old bookings, loaded once", "hoa's monday meeting". Right of it, "yes: stream": "tell the host when a guest cancels today", "stop a stolen card before the booking is confirmed". Grey note: "a stream runs day and night, and someone has to wake up when it stops".
- **Accent:** violet behind the question. No blue.
- **Bubbles:**
  - hoa: "i need it real time!"
  - an: "when do you look at it?"
  - hoa: "every monday."

#### `4-09-check-the-stream.js`

- **Reader gets:** compute the same numbers once with a batch and compare, because it finds mistakes that no alert will show.
- **Caption:** "tuan built a quick streaming job of his own. an checks it with one plain query at night."
- **People:** tuan (left, unsure), an (right, neutral).
- **Draw:** a table "mismatches" with header `window_start | stream_revenue | batch_revenue` and three rows: `09:30 | 41,450,000 | 42,650,000`; `11:00 | NULL | 33,100,000`; `11:30 | 450,000 | NULL`. Notes beside them: "1,200,000 too low", "a window is missing", "a window that never was". Below, the SQL:
  `FROM stream_revenue s`,
  `FULL JOIN batch_revenue b USING (window_start)`,
  `WHERE s.revenue IS DISTINCT FROM b.revenue`.
  Label at `IS DISTINCT FROM`: "like <>, but it also works with NULL".
- **Accent:** violet behind `IS DISTINCT FROM`. No blue.
- **Bubbles:**
  - tuan: "it never showed an error."
  - an: "no. it was just wrong. that is why we compare."

#### `4-10-the-whole-pipeline.js`

- **Reader gets:** a pipeline survives a crash at any point if it handles bad messages, writes rows and windows together, and moves the bookmark last.
- **Caption:** "an puts all the parts in one line. then tuan pulls the plug, in every gap."
- **People:** tuan (left, happy, holding a plug), an (right, happy).
- **Draw:** the pipeline from left to right, or in two rows: the topic `rehearsal` (3 partitions, "395 messages: 392 and 3 broken ones") , "1 decode", a branch down to a tray `rehearsal.dlq` labelled "bad ones: send and flush, before step 2", "2 one transaction: events + windows" into a cylinder, "3 move the bookmark, last". A small lightning in each gap, each with "read again, harmless". Result sign: "373 events. the 3 broken ones in the tray. nothing lost". At the bottom, "what an watches": "lag", "messages in the dlq", "the newest event in the table: 11:18:36 utc". Grey note: "after a crash the tray may hold a message twice. that is fine".
- **Accent:** violet behind "3 move the bookmark, last". No blue.
- **Bubbles:**
  - tuan: "bad, late, twice, or dead in the middle. it survives."
  - an: "and i can see when it stops."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "count by when it happened"; "a watermark says when a window is closed"; "late event? compute the window again"; "nobody acts within minutes? use a batch"; "check the stream with a batch".
- **Accent:** violet behind "use a batch". No blue.
- **Bubbles:**
  - an (`think:true`): "linh asked for live numbers. i have one question for her."

### Epilogue

#### `5-01-seconds-later.js`

- **Reader gets:** the alert is a stream because a host acts on it at once, and the dashboard stays a daily batch because that is enough.
- **Caption:** "epilogue: a guest cancels. seconds later, the host knows."
- **People:** bao (left, happy, looking at a phone), linh (middle, happy), an (right, happy), `s` about 0.55.
- **Draw:** top left, a big phone with a message: "listing 28: booking 1090 was cancelled". Under it, small: "cancelled 11:18:36, received 11:18:39 (utc)". Top right, a browser frame titled "revenue, yesterday" with a small bar sketch and the line "updated once a day, at 6:00". Between them a small sign with two arrows: "stream" to the phone, "batch" to the dashboard.
- **Accent:** violet behind "booking 1090 was cancelled". No blue.
- **Bubbles:**
  - bao: "the host can offer the room again tonight."
  - an: "linh, if you saw revenue five minutes earlier, what would you change?"
  - linh: "nothing. i read it at eight."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you run the broker and break the pipeline yourself.
- **Caption:** "the end" by hand at about 130px, then "now start a broker, and pull the plug yourself." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a paper sign: "the course: learn streaming", then the address on its own line, exactly: `https://marklearndata.com/courses/#streaming`. Under it in grey, two lines at most: "10 stages. everything runs on your own computer, with docker and python. no account, no cloud." Above the people, a short log of five boxes as decoration, the last one just landing.
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every number, command and line of code with this brief, character by character: quotes,
brackets, dots, spaces. Check that 392 is called deliveries, messages or rows, and 373 is called events. Count the
violet swipes (one at most) and blue marks (one at most). Re-render until clean (usually two passes).

## Build the PDF

The assembling agent runs this once all 48 pages are checked, not the page artists:

```sh
# run from the root of the worktree
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/streaming/images pdfs/streaming-comic.pdf
```

It binds every PNG in `comics/streaming/images/` in file-name order. After adding or removing a page, also
update the `<img>` list in `comics/streaming/index.html`.
