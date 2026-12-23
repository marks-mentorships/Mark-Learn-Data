# Comic brief: "terraform, drawn"

A 48-page comic for the course "Learn Terraform". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The code and the
outputs below come from the course or from a run of its exercises with Terraform 1.16.1. Copy them exactly.
Where a line is only `...`, output was cut there: draw the `...` too.

Take the format only. Do not copy any other comic's setting, jokes or wording.

## Files

- Page scripts: `comics/terraform/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/terraform/src/2-04-moved.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/terraform/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/terraform/images/2-04-moved.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the root of this worktree, with Node 22 (the default `node` is 18,
  which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/terraform/src/2-*.js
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
- `lines(arr,x,y,size,lh)` prints several lines of code or output. Leading spaces are kept.
- `cyl(x,y,w,h)` draws a storage cylinder. Use it for databases and volumes. Draw a bucket as a rough
  pail: an ellipse, two slanted lines, a curve for the bottom.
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
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a big file or
   terminal window, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, error messages and anything a
   terminal prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to
   52px, code and terminal text 38 to 46px.
6. Real data on screens and papers. The code, names, numbers and output must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show Terraform code:

11. The prompt is a plain `$ ` in front of what the person types. Lines without `$` are what the
    terminal prints. Between two commands leave a little space.
12. The handwriting font is not monospaced. Where a block below lines up its `=` signs, draw the name,
    the `=` and the value as separate `text()` calls at fixed x. The same goes for table columns.
    A single line of code can be one `text()` call.
13. At 38px a line of 68 characters is about 1100px wide; keep a line under 75 characters. Break a
    long line only where this brief breaks it.
14. The plan symbols `+`, `~`, `-` and `-/+` carry the meaning. Draw them in the code font size or
    bigger, never as pictures. Nothing is green or red: ink only.
15. In JS, put code in single or double quotes, never in backticks: a backtick string would replace
    `${...}`. To draw the two characters `\n`, write `\\n` in the script.
16. Code uses straight quotes (`"`). Bubbles and captions may use `\u2019`.
17. Draw ticks and crosses with `curve`/`line`, not with special characters.
18. `an`, `tuan` and the others are lowercase in captions and bubbles. Inside code and data, `An`,
    `Tuan` and `Bao` keep their capital. Never write "he" or "she" for an, tuan, hoa or bao.
19. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** After the other comics. The homestay booking app in Hanoi has a warehouse, reports, and a lot
of storage around them. an can use a terminal, git and docker by now. Then linh asks a simple
question about an old bucket of files: who made this, and how? Nobody knows. Somebody clicked it
together in 2019. an learns Terraform, so that the company never has to guess again.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Learns every idea on the page. |
| tuan | engineer | Built the app. The calm guide, but also wants to rename a bucket full of data. |
| linh | founder | Asks the question that starts the story, and asks it again at the end. Not technical. |
| hoa | marketing lead | Takes over one file (chapter 2) and edits a list of tables (chapter 2). |
| bao | sales lead | Made the mystery bucket by hand in 2019, and only says so in chapter 4. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *write it down* (course stages 0 and 1). Nobody can rebuild the old bucket. an writes down one small
   file as code, reads the plan, applies it, and learns to spot the plan line that destroys something.
2. *what terraform remembers* (stages 2 and 3). Terraform keeps notes about what it built: the state.
   an learns what is in it, renames without rebuilding, and replaces copy and paste with variables
   and loops.
3. *build something real* (stages 4 to 6). The same three commands now make containers, a database
   whose data survives, reusable modules, and a small data lake on a pretend AWS.
4. *not alone anymore* (stages 7 to 9). Other people and programs touch the lake. an decides who may
   do what, shares the state, adopts bao's old bucket, handles changes made by hand, and gets
   changes reviewed and tested.

**Real or pretend.** In the story, chapter 4 is about the company's own lake, which many people touch. In
the course the reader practises all of it on LocalStack. Page 4-01 says so in a grey note.

Epilogue: linh asks the first question again. This time the answer is a folder of code.

## Facts to keep

These are true for the version the course uses (Terraform 1.11 or newer, tested on 1.16.1). Do not
"improve" a page against them.

- `terraform plan` changes nothing real. Only `terraform apply` does, after the full word `yes`.
- A `local_file` can never change in place. Any change replaces it (`-/+`). Buckets and objects can
  change in place (`~`).
- Destroying a bucket that still holds files Terraform does not manage stops with the error
  `BucketNotEmpty`. So never write "all the data is deleted" about a bucket rename. The new bucket is
  empty, and the old one is asked to go.
- `sensitive = true` hides a value on the screen. It does not encrypt it in the state file.
- A `moved` or `removed` block belongs in the code before the apply. It cannot bring anything back.
- LocalStack is a pretend AWS in one container on your own computer. It forgets everything when it
  stops. It stores IAM policies but does **not** enforce them. So never draw LocalStack refusing
  someone. The IAM pages show what a policy *says*.
- When another person holds the state lock, `terraform plan` stops at once with an error. The person
  waits and tries again; Terraform itself does not wait.
- `terraform plan -refresh-only` and the normal `terraform plan` show a change made by hand with the
  arrows in opposite directions. Page 4-07 depends on it.
- `prevent_destroy` lives in the code. Delete the resource block and the protection is gone too.
- `for_each` with a variable needs `type = set(string)` (or a map), not a list.

## Sample data

an works in one small practice folder per idea, as the course does. So the numbers in a plan count only
the things on that page. The terminal title is the name of the folder.

### Names used everywhere

| Name | What it is |
| --- | --- |
| `homestay-legacy-exports` | the old bucket from 2019. Mystery in 1-02, adopted in 4-06 |
| `homestay-lake` | the bucket that tuan wants to rename in 1-09. Only there |
| `homestay-lake-pretty-liger` | a name that Terraform made up (`random_pet`), chapters 2 to 4 |
| `homestay-lake-dev` | an's practice lake on LocalStack, chapter 3, and the test in 4-10 |
| `homestay-lake-prod` | the lake that people use, chapter 4 |
| `homestay-final-dev`, `homestay-final-prod` | the two copies in the epilogue |

The layers of the lake are the first part of each file name: `bronze/` data as it arrived, `silver/`
cleaned data, `gold/` ready for reports.

Bookings: user 5 books listing 2 on 2020-01-04 is row 44, as in the first comic. The monthly files are
`bookings_2020-01.csv`, `bookings_2020-02.csv` and `bookings_2020-03.csv`, 100 bookings each, with the
columns `id,user_id,listing_id,created_at,nights,amount`. Never draw row 44 inside a monthly file.

### Block A: the first resource (`main.tf`, chapter 1)

```
resource "local_file" "readme" {
  filename = "lake/README.md"
  content  = "Homestay data lake\n"
}
```

### Block B: the provider (`providers.tf`, chapter 1)

```
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "2.9.1"
    }
  }
}
```

### Block C: `terraform init` in a new folder

```
$ terraform init
...
- Installing hashicorp/local v2.9.1...
- Installed hashicorp/local v2.9.1 (signed by HashiCorp)

Terraform has created a lock file .terraform.lock.hcl
...
Terraform has been successfully initialized!
```

### Block D: `terraform plan`, for block A

```
$ terraform plan
...
  # local_file.readme will be created
  + resource "local_file" "readme" {
      + content   = <<-EOT
            Homestay data lake
        EOT
...
      + filename  = "lake/README.md"
      + id        = (known after apply)
    }

Plan: 1 to add, 0 to change, 0 to destroy.
```

### Block E: `terraform apply`, for block A

```
$ terraform apply
...
Plan: 1 to add, 0 to change, 0 to destroy.

Do you want to perform these actions?
  Terraform will perform the actions described above.
  Only 'yes' will be accepted to approve.

  Enter a value: yes

local_file.readme: Creating...
local_file.readme: Creation complete after 0s

Apply complete! Resources: 1 added, 0 changed, 0 destroyed.
```

(The real line `Creation complete after 0s` ends with an id in square brackets. The comic leaves it out.)

### Block F: the plan after the text of the file changed

The new line in `main.tf`: `content  = "Homestay data lake\nOwner: An\n"`

```
$ terraform plan
...
  # local_file.readme must be replaced
-/+ resource "local_file" "readme" {
      ~ content   = <<-EOT # forces replacement
            Homestay data lake
          + Owner: An
        EOT
...
Plan: 1 to add, 0 to change, 1 to destroy.
```

### Block G: tuan's plan (chapter 1)

```
  # aws_s3_bucket.lake must be replaced
-/+ resource "aws_s3_bucket" "lake" {
      ~ bucket = "homestay-lake" -> "homestay-data-lake"
          # forces replacement
...
  # aws_s3_bucket.logs will be updated in-place
  ~ "team" = "ops" -> "data"
...
  # aws_s3_bucket.reports will be created
...
  # aws_s3_object.old_export will be destroyed
...
Plan: 2 to add, 1 to change, 2 to destroy.
```

(Terraform prints `# forces replacement` at the end of the `bucket` line. The comic breaks it to leave room for
the notes in the margin.)

### Block H: two connected resources (chapter 1)

```
resource "local_file" "manifest" {
  filename = "lake/manifest.json"
  content = jsonencode({
    file   = local_file.bookings.filename
    sha256 = local_file.bookings.content_sha256
  })
}

resource "local_file" "bookings" {
  filename = "lake/bookings.csv"
  content  = "id,user_id,listing_id,created_at\n44,5,2,2020-01-04\n"
}
```

The apply creates `local_file.bookings` first, then `local_file.manifest`. The destroy goes the other way.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go. A code block under a page belongs to that page: draw it line by line.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about Terraform: you write down what must exist, and a program builds it.
- **Caption:** no `cCaption`. Title by hand, about 120px: "terraform," and "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), pose `point` at the paper, mood happy.
- **Draw:** a big sheet of paper titled `main.tf` with block A on it. From the paper an arrow goes to three things that stand on a shelf: a file, a container box, a bucket. Behind them, in grey and half erased, a web page with a "Create" button.
- **Accent:** violet behind the word `resource` on the paper. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. a new thing to learn."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "writes it down"; tuan / engineer / "built the app"; linh / founder / "asks questions"; hoa / marketing lead / "edits the list"; bao / sales lead / "clicked once".
- **Draw:** below the row, a contents box with four lines: "1  write it down", "2  what terraform remembers", "3  build something real", "4  not alone anymore".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "we have so many things online. who keeps track?"
  - tuan: "a text file can."

### Chapter 1: write it down (stages 0 and 1)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about describing one small thing in a text file and letting Terraform build it.
- **Caption:** `cChapter('chapter 1', 'write it down', 'nobody remembers how the old bucket was made')`.
- **People:** none.
- **Draw:** left, a hand-drawn mouse pointer over a button "Create" and a bucket with a big "?". Right, a sheet of paper `main.tf` and the same bucket, neat, without the question mark.
- **Accent:** no extra violet. One arrow from the paper to the neat bucket may be blue.
- **Bubbles:** none.

#### `1-02-clicked-in-2019.js`

- **Reader gets:** something made by clicking leaves no record, so nobody can explain it, review it or build it again.
- **Caption:** "linh finds an old bucket of files online. she asks one question."
- **People:** linh (left, neutral), tuan (middle, unsure), an (right, `think`, unsure).
- **Draw:** a browser window titled `web console` with one bucket, `homestay-legacy-exports`, "created: 2019", and under it three empty lines: "made by: ?", "settings: ?", "why: ?". Grey note: "a bucket = online storage for files".
- **Accent:** violet behind "made by: ?". No blue.
- **Bubbles:**
  - linh: "who made this? can we make a second one for testing?"
  - tuan: "somebody clicked it together. years ago."
  - an: "so nobody knows which settings they chose."

#### `1-03-say-what-must-exist.js`

- **Reader gets:** infrastructure as code means a text file says what must exist, and Terraform works out the steps.
- **Caption:** "infrastructure as code: a file says what must exist. terraform builds it."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** a paper `main.tf`, an arrow into a rough box "terraform", and arrows out to a file, a container and a bucket. Around the picture four labels with lines to the parts: on the paper: "resource: one thing you want"; on the box: "plan: the list of changes it would make"; on a small plug at the box: "provider: a plugin for one kind of system"; on a small notebook beside the box: "state: what it has built". At the bottom, three words with ticks: "review it", "repeat it", "rebuild it", and in grey: "it rebuilds the bucket. the data that was inside does not come back."
- **Accent:** violet behind "what must exist" written on the paper. No blue.
- **Bubbles:**
  - an: "so it is a script?"
  - tuan: "no. you write the end result, not the steps."

#### `1-04-a-block.js`

- **Reader gets:** a resource block has a type, a name you choose, and arguments; type and name together are its address.
- **Caption:** "an starts small: one text file on the laptop, written down as code."
- **People:** an (`point` at the code, happy).
- **Draw:** an editor window titled `main.tf` with block A, large (46px). Labels with lines: at `"local_file"`: "the type: what kind of thing"; at `"readme"`: "the name: you choose it"; at `filename = ...`: "an argument: name = value"; at `\n`: "ends the line". Below, the two labels join into one box: `local_file.readme` with "its address". Grey notes: "text goes in quotes. an address never does." and "the files end in .tf. the order of the blocks does not matter."
- **Accent:** violet behind `local_file.readme` in the address box. No blue.
- **Bubbles:**
  - an: "i do not say how. i say what."

#### `1-05-init.js`

- **Reader gets:** terraform init gets a folder ready by downloading its providers and writing down their exact versions.
- **Caption:** "first, once per folder: init. it fetches the plugins."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** left, a small editor `providers.tf` with block B. Right or below, a terminal `first_file` with block C, then `$ terraform validate` and `Success! The configuration is valid.` From the providers file a dotted arrow goes to a drawn plug with the tag `local 2.9.1`. A paper `.terraform.lock.hcl` with a pin: "the exact versions. goes in git." Grey note: "validate finds mistakes. terraform fmt tidies the spaces."
- **Accent:** violet behind `terraform init`. Blue arrow from the providers file to the plug.
- **Bubbles:**
  - tuan: "a provider is a plugin. this one knows files."
  - an: "and later one for docker, and one for aws."

#### `1-06-plan.js`

- **Reader gets:** terraform plan compares the code with what exists and lists the differences, and it changes nothing.
- **Caption:** "plan shows what would happen. nothing happens yet."
- **People:** an (`think`, happy).
- **Draw:** a large terminal `first_file` with block D. Labels: at the `+`: "create"; at `(known after apply)`: "does not exist yet"; at the last line: "read this line first". Beside the window, an empty folder `lake` in dashed grey: "still nothing here".
- **Accent:** violet behind the line `Plan: 1 to add, 0 to change, 0 to destroy.` No blue.
- **Bubbles:**
  - an: "i can run this as often as i like."

#### `1-07-apply.js`

- **Reader gets:** terraform apply shows the plan again, waits for the full word yes, and then builds.
- **Caption:** "apply shows the same plan, then waits for one word."
- **People:** an (left, `wave`, happy), tuan (right, neutral).
- **Draw:** a terminal `first_file` with block E. Next to it the folder `lake` with the file `README.md` in it, now in ink, and its text "Homestay data lake". Below, a second small terminal: `$ terraform plan` / `No changes. Your infrastructure matches the configuration.`
- **Accent:** violet behind the typed `yes`. Blue arrow from `Creation complete` to the file.
- **Bubbles:**
  - tuan: "type yes. not y. all three letters."
  - an: "and a second plan has nothing left to do."

#### `1-08-replace.js`

- **Reader gets:** some changes cannot be made in place, so Terraform destroys the old thing and creates a new one, shown as -/+.
- **Caption:** "an adds one line of text. terraform wants to replace the whole file."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** a terminal `first_file` with block F. Under it a legend of four big symbols, each with one line: `+` "create", `~` "change it, it stays", `-` "destroy", `-/+` "destroy, then create a new one". Arrow from the legend's `-/+` to the line `-/+ resource ...`. Grey note: "a replacement counts twice: 1 to add, 1 to destroy".
- **Accent:** violet behind `# forces replacement`. The arrow is blue.
- **Bubbles:**
  - an: "destroy? i only added my name."
  - tuan: "for a text file, no harm. for a database, stop."

#### `1-09-read-tuans-plan.js`

- **Reader gets:** reading a plan means finding every line that destroys or replaces, and asking what is inside that thing.
- **Caption:** "tuan wants to rename a bucket, and asks an to read the plan first."
- **People:** tuan (left, `think`), an (right, `point` at the plan, unsure).
- **Draw:** a long sheet of paper `plan.txt` with block G. In the margin, hand-written marks: beside `lake`: "new, empty bucket. the old one must go!"; beside `logs`: "only a label. fine"; beside `reports`: "new. fine"; beside `old_export`: "gone for good. sure?". Grey note at the bottom: "a bucket cannot be renamed. a new name is a new bucket."
- **Accent:** violet behind `must be replaced`. Blue circle around `2 to destroy` in the last line.
- **Bubbles:**
  - an: "this bucket is full of data. i would not say yes."
  - tuan: "good. that is why i asked."

#### `1-10-order.js`

- **Reader gets:** when one resource uses a value of another, Terraform builds the other one first, and destroys in reverse.
- **Caption:** "one thing uses another. that tells terraform the order."
- **People:** an (happy).
- **Draw:** left, an editor `main.tf` with block H (38px; draw the long `content` line of `bookings` broken after `created_at\n`). From `local_file.bookings.filename` an arrow to the `bookings` block: "a reference: no quotes". Right, two small strips. "apply": 1 `bookings.csv`, then 2 `manifest.json`. "terraform destroy": 1 `manifest.json`, then 2 `bookings.csv`. Under the second strip the text `There is no undo. Only 'yes' will be accepted to confirm.` Grey note: "a manifest = a list of what was delivered, with a fingerprint".
- **Accent:** violet behind `local_file.bookings.filename`. The reference arrow is blue.
- **Bubbles:**
  - an: "manifest is written first, but built second."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "write what must exist, not the steps"; "init once, then plan, then apply"; "plan changes nothing. apply needs yes"; "-/+ means destroy, then create"; "a reference sets the order".
- **Accent:** violet behind "-/+". No blue.
- **Bubbles:**
  - an (`think:true`): "how did it know that the file was already there?"

### Chapter 2: what terraform remembers (stages 2 and 3)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about the notes Terraform keeps, and about writing code once instead of copying it.
- **Caption:** `cChapter('chapter 2', 'what terraform remembers', 'the file next to the code')`.
- **People:** none.
- **Draw:** a notebook labelled `terraform.tfstate` with three short scribbled rows, lying between a paper `main.tf` and a file folder `lake`. Thin lines tie the paper to a row and the row to the folder.
- **Accent:** no extra violet. One of the thin lines may be blue.
- **Bubbles:** none.

#### `2-02-the-state.js`

- **Reader gets:** the state is the file where Terraform ties each address in your code to the real thing it made.
- **Caption:** "terraform keeps notes. the notes are called the state."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** three columns joined by lines. "your code": `random_pet.bucket` in `main.tf`. "the state": a notebook `terraform.tfstate` with the row `random_pet.bucket` = `homestay-lake-pretty-liger`. "the real thing": a bucket tag with `homestay-lake-pretty-liger`. Below, a terminal: the block. Grey notes: "random_pet makes up a name" and "without the state, terraform would make everything again".

```
$ terraform state list
random_pet.bucket
$ terraform state show random_pet.bucket
# random_pet.bucket:
resource "random_pet" "bucket" {
    id        = "homestay-lake-pretty-liger"
    length    = 2
    prefix    = "homestay-lake"
    separator = "-"
}
```

- **Accent:** violet behind the row in the notebook. No blue.
- **Bubbles:**
  - an: "so that is how it knows what is already there."
  - tuan: "read it with commands. never edit it by hand."

#### `2-03-a-secret-in-the-notes.js`

- **Reader gets:** the state can hold passwords as plain text, so it never goes into git.
- **Caption:** "an hides a password from the screen. it is still in the notes."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** two terminals or papers, one above the other. First, "on the screen": `warehouse_password = <sensitive>`. Second, "in the file": the two lines below. At the bottom, two boxes. "in git": `main.tf`, `.terraform.lock.hcl`. "never in git": `terraform.tfstate`, `.terraform/`. Beside the second box a paper `.gitignore` with `*.tfstate*` and `.terraform/`.

```
$ terraform output
warehouse_password = <sensitive>
```

```
$ grep '"result"' terraform.tfstate
            "result": "3y62SIZvyYG6J2ZwDpVl",
...
```

- **Accent:** violet behind the plain password. No blue.
- **Bubbles:**
  - an: "sensitive hides it here, but not there!"
  - tuan: "who can read the state can read your secrets."

#### `2-04-moved.js`

- **Reader gets:** renaming a resource looks like destroy and create, and a moved block tells Terraform it is the same thing.
- **Caption:** "an gives a resource a better name. terraform thinks the old one is gone."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** two rows. Row 1, "just rename it": the plan lines of the first block, and a picture: the tag `homestay-lake-pretty-liger` crossed out, a new tag with "?". Row 2, "rename it, and add this": an editor with the `moved` block, an arrow to the plan lines of the third block, and one tag, `homestay-lake-pretty-liger`, untouched.

```
  # random_pet.bucket will be destroyed
  # random_pet.lake_name will be created
Plan: 1 to add, 0 to change, 1 to destroy.
```

```
moved {
  from = random_pet.bucket
  to   = random_pet.lake_name
}
```

```
  # random_pet.bucket has moved to random_pet.lake_name
Plan: 0 to add, 0 to change, 0 to destroy.
```

- **Accent:** violet behind `has moved to`. Blue arrow from the `moved` block to the second plan.
- **Bubbles:**
  - an: "same thing, new address."
  - tuan: "add it before you apply. later is too late."

#### `2-05-removed.js`

- **Reader gets:** a removed block makes Terraform forget a thing without deleting it, so another team can take it over.
- **Caption:** "hoa\u2019s team takes over one file. terraform must let go of it, not delete it."
- **People:** hoa (left, happy, hands near the file), an (right, happy).
- **Draw:** the file `lake/campaigns.csv` with three rows: `campaign,clicks`, `autumn,120`, `winter,310`, on hoa's side of a dashed line. On an's side the notebook "state" with two rows, `local_file.campaigns` struck through and `local_file.readme` kept. Above, an editor with the `removed` block. Below, a terminal with the plan lines. Grey note: "only delete the resource block, and the plan says: will be destroyed".

```
removed {
  from = local_file.campaigns
  lifecycle {
    destroy = false
  }
}
```

```
 # local_file.campaigns will no longer be managed by Terraform,
    but will not be destroyed
...
Plan: 0 to add, 0 to change, 0 to destroy.
```

- **Accent:** violet behind `destroy = false`. No blue.
- **Bubbles:**
  - hoa: "this file is ours now, right?"
  - an: "yes. terraform forgets it. the file stays."

#### `2-06-variables.js`

- **Reader gets:** a variable is an input, so the same code works for dev and prod with different values.
- **Caption:** "the word dev is typed in everywhere. an turns it into an input."
- **People:** an (happy).
- **Draw:** left, an editor `main.tf` with the first block. Right, a small paper `terraform.tfvars` with `environment = "dev"`, arrow into `var.environment`. Below, two files. In ink, `lake/dev/config.json`: "applied, with the value from the paper". Dashed in grey, `lake/prod/config.json`, under the command `$ terraform plan -var environment=prod`: "only a plan. nothing is made yet". A ladder of four rungs, "who wins", from bottom to top: `default`, `TF_VAR_environment`, `terraform.tfvars`, `-var`. Warning box: "one folder has one state. here prod would replace dev."

```
variable "environment" {
  type = string
}

resource "local_file" "config" {
  filename = "lake/${var.environment}/config.json"
  ...
}
```

- **Accent:** violet behind `var.environment` in the filename. Blue arrow from `terraform.tfvars`.
- **Bubbles:**
  - an: "the code stays. only the value changes."

#### `2-07-validation.js`

- **Reader gets:** a validation block stops a bad value at the plan, before anything is built.
- **Caption:** "somebody types prd. the code says no."
- **People:** bao (left, unsure, at a laptop), an (right, happy).
- **Draw:** an editor with the first block. An arrow to a terminal with the second block. A small gate or barrier between "prd" and an empty folder: `dev`, `staging` and `prod` have ticks, `prd` a cross.

```
variable "environment" {
  type    = string
  default = "dev"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment must be dev, staging or prod."
  }
}
```

```
$ terraform plan -var environment=prd
...
Error: Invalid value for variable
...
environment must be dev, staging or prod.
```

- **Accent:** violet behind the printed message `environment must be dev, staging or prod.` No blue.
- **Bubbles:**
  - bao: "i forgot one letter."
  - an: "and nothing was built. perfect."

#### `2-08-locals-and-outputs.js`

- **Reader gets:** a local builds a value once for use inside the code, and an output hands a result to people and scripts.
- **Caption:** "one name, built once, used everywhere. and one answer handed out."
- **People:** tuan (left), an (right, happy).
- **Draw:** a small workshop picture: on the left the input `environment = "dev"` goes in; in the middle a workbench card "local: made once, used inside" with the first block; two files made from it, `out/homestay-dev-report.csv` and `out/homestay-dev.log`; on the right a counter window "output: what others may read" with the second block. Below, a terminal: `$ terraform output -raw report_file` / `out/homestay-dev-report.csv`. Grey note: "the block is `locals`. you read it with `local.`"

```
locals {
  prefix = "homestay-${var.environment}"
}
```

```
output "report_file" {
  value = local_file.report.filename
}
```

- **Accent:** violet behind `prefix = "homestay-${var.environment}"`. No blue.
- **Bubbles:**
  - tuan: "my script needs the file name."
  - an: "ask for the output. do not copy it."

#### `2-09-for-each.js`

- **Reader gets:** for_each writes one block for many things and names each copy, so removing one does not disturb the others.
- **Caption:** "three blocks that say the same? write one, and name the copies."
- **People:** an (`wave`, happy).
- **Draw:** an editor with the block. An arrow to three folders `bronze`, `silver`, `gold`, each with a `README.md`. A terminal: `$ terraform state list` and the three addresses. At the bottom, a comparison of two strips, "take silver away". Strip "for_each, by name": bronze, silver (crossed out), gold; "1 destroyed". Strip "count, by number": `[0]` bronze, `[1]` silver, `[2]` gold; after: `[1]` becomes gold (replaced), `[2]` destroyed; "2 destroyed, 1 made again".

```
resource "local_file" "layer" {
  for_each = var.layers

  filename = "lake/${each.key}/README.md"
  content  = "Layer: ${each.key}\n"
}
```

```
$ terraform state list
local_file.layer["bronze"]
local_file.layer["gold"]
local_file.layer["silver"]
```

  Draw next to the code, in grey: `var.layers` = `["bronze", "silver", "gold"]`, "type set(string)".

- **Accent:** violet behind `for_each = var.layers`. No blue.
- **Bubbles:**
  - an: "names stay put. numbers shift."

#### `2-10-a-list-anyone-can-edit.js`

- **Reader gets:** the list of things can live in a plain YAML file, so people can change it without touching the code.
- **Caption:** "hoa wants a new table. hoa does not need to learn terraform for that."
- **People:** hoa (left, `point` at the list, happy), an (right, happy).
- **Draw:** upper left, a paper `tables.yaml` with the first block (16 lines, 38px, about 950px wide). Below it, an editor `main.tf` with the second block. Along the right side, three small files: `lake/silver/bookings.json`, `lake/silver/listings.json`, `lake/gold/daily_revenue.json`; `old_payments` stays behind in grey.

```
- name: bookings
  layer: silver
  columns: [id, user_id, listing_id, created_at]
  enabled: true
- name: listings
  layer: silver
  columns: [id, host_id, city]
  enabled: true
- name: daily_revenue
  layer: gold
  columns: [day, revenue]
  enabled: true
- name: old_payments
  layer: bronze
  columns: [id]
  enabled: false
```

```
locals {
  all_tables = yamldecode(file("tables.yaml"))
  tables = { for t in local.all_tables :
             t.name => t if t.enabled }
}
```

  Grey labels: at `yamldecode`: "text becomes a list"; at `if t.enabled`: "only these"; under the block: "then: for_each = local.tables".

- **Accent:** violet behind `if t.enabled`. Blue arrow from the YAML paper to the code.
- **Bubbles:**
  - hoa: "i add four lines to the list?"
  - an: "yes. and i read the plan."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "the state ties your code to the real thing"; "it can hold secrets. never in git"; "moved: new name, same thing"; "variables go in, outputs come out"; "for_each: one block, many named copies".
- **Accent:** violet behind "never in git". No blue.
- **Bubbles:**
  - an (`think:true`): "enough text files. can it run a database?"

### Chapter 3: build something real (stages 4 to 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 uses the same commands for containers, modules and a small data lake.
- **Caption:** `cChapter('chapter 3', 'build something real', 'same three commands, bigger things')`.
- **People:** none.
- **Draw:** three small stamps, `init`, `plan`, `apply`, in a row, and above them a growing line of things: a file, a container box, a database cylinder, a bucket with three layers.
- **Accent:** no extra violet. The arrow under the growing line may be blue.
- **Bubbles:** none.

#### `3-02-a-container.js`

- **Reader gets:** with another provider the same kind of block runs a container, and references join the image to it.
- **Caption:** "a different plugin, the same words. now terraform runs a container."
- **People:** tuan (left), an (right, happy).
- **Draw:** an editor with the block. An arrow to a container box `tf-docs`, with a small door "80" on it and a door "8088" on the laptop around it. Next to it a browser window `localhost:8088` that shows "Homestay data catalogue" as a big heading. Grey notes: "nginx = a small web server" and "a page text is copied into the container. that part is left out here."

```
resource "docker_image" "nginx" {
  name         = "nginx:1.29-alpine"
  keep_locally = true
}

resource "docker_container" "docs" {
  name  = "tf-docs"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = 8088
    ip       = "127.0.0.1"
  }
  ...
}
```

- **Accent:** violet behind `docker_image.nginx.image_id`. Blue arrow from the container to the browser.
- **Bubbles:**
  - an: "image first, then the container. the reference says so."
  - tuan: "change the port, and it gets a new container."

#### `3-03-data-outside-the-container.js`

- **Reader gets:** replacing a container loses what is inside it, so a database keeps its data in a volume, which is its own resource.
- **Caption:** "a container can be replaced at any time. so its data must live outside."
- **People:** an (happy).
- **Draw:** top, an editor with the first block and the grey note "inside the container block: volumes". Middle, the picture: an old container `tf-warehouse` crossed out, a new one beside it, and under both one cylinder `tf-warehouse-data` with a line to the new one. Bottom, a terminal with the second block. Draw the result as a small table with fixed columns.

```
resource "docker_volume" "data" {
  name = "tf-warehouse-data"
}
...
  volumes {
    volume_name    = docker_volume.data.name
    container_path = "/var/lib/postgresql"
  }
```

```
$ terraform apply -replace=docker_container.warehouse
...
Apply complete! Resources: 1 added, 0 changed, 1 destroyed.
$ docker exec tf-warehouse psql -U postgres -c "SELECT * FROM bookings"
 id | user_id | listing_id | created_at
----+---------+------------+------------
 43 |       9 |          7 | 2020-01-03
 44 |       5 |          2 | 2020-01-04
 45 |       5 |         11 | 2020-01-06
(3 rows)
```

- **Accent:** violet behind row 44. No blue.
- **Bubbles:**
  - an: "new container, old data. row 44 is still here!"

#### `3-04-two-containers-talk.js`

- **Reader gets:** on a shared network containers find each other by name, and Terraform waits until the database is ready.
- **Caption:** "one container loads the bookings into the other. they need a road between them."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a rounded shape labelled `tf-net` holding two container boxes: `tf-net-loader` with a paper `bookings.csv`, and `tf-net-warehouse` with a cylinder. An arrow from loader to warehouse with the label "host: tf-net-warehouse". On the warehouse a small sign "ready?" with a tick, label: "healthcheck: asks until the database answers". Below, the order as four numbered steps: "1 network and image", "2 warehouse starts", "3 warehouse is ready", "4 loader runs and stops". A terminal: the block.

```
$ terraform apply
...
Apply complete! Resources: 4 added, 0 changed, 0 destroyed.
$ docker exec tf-net-warehouse psql -U postgres -c "SELECT count(*) FROM bookings"
 count
-------
   100
(1 row)
```

  This `docker exec` line is long: break it after `psql -U postgres` with a ` \` and indent the rest.

- **Accent:** violet behind `100`. The arrow from loader to warehouse is blue.
- **Bubbles:**
  - an: "one hundred bookings, loaded by apply."
  - tuan: "for a few containers, docker compose is simpler. this is practice."

#### `3-05-prevent-destroy.js`

- **Reader gets:** prevent_destroy makes Terraform refuse any plan that would destroy a thing you cannot afford to lose.
- **Caption:** "tuan types terraform destroy. in the wrong window."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** an editor with the first block, a padlock drawn on the cylinder `tf-prod-data`. A terminal with the second block. Two small grey notes: "delete this whole block from the code, and the lock is gone too" and "ignore_changes = [labels] leaves one setting to somebody else".

```
resource "docker_volume" "data" {
  name = "tf-prod-data"

  lifecycle {
    prevent_destroy = true
  }
}
```

```
$ terraform destroy
...
Plan: 0 to add, 0 to change, 3 to destroy.

Error: Instance cannot be destroyed
```

- **Accent:** violet behind `prevent_destroy = true`. No blue.
- **Bubbles:**
  - tuan: "that was the production window."
  - an: "one locked thing stops the whole destroy."

#### `3-06-a-module.js`

- **Reader gets:** a module is a folder of code you write once and call many times with different inputs.
- **Caption:** "an and tuan need the same thing twice. so it becomes a building block."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** in the middle a machine `modules/dataset` with three input slots `name`, `owner`, `layer` and one output chute `path`. Left, the call `module "bookings"`; right, the call `module "daily_revenue"`. From the machine two folders: `lake/bronze/bookings` with "bookings: ask An" and `lake/gold/daily_revenue` with "daily_revenue: ask Tuan". Grey notes: "layer was left out, so it is the default: bronze" and "new module block? run terraform init again".

```
module "bookings" {
  source = "./modules/dataset"
  name   = "bookings"
  owner  = "An"
}
```

```
module "daily_revenue" {
  source = "./modules/dataset"
  name   = "daily_revenue"
  owner  = "Tuan"
  layer  = "gold"
}
```

- **Accent:** violet behind `source = "./modules/dataset"` in one of the calls. No blue.
- **Bubbles:**
  - an: "variables in, outputs out. nothing else gets through."
  - tuan: "same code, twice, and no copying."

#### `3-07-move-into-a-module.js`

- **Reader gets:** moving a resource into a module changes its address, so it needs a moved block to stay the same thing.
- **Caption:** "an tidies the old code into a module. the address changes again."
- **People:** an (`think`, happy).
- **Draw:** left, a loose card `random_pet.lake_name`; right, a box `module.lake` with the card `random_pet.name` inside it. An arrow from left to right labelled "moved". Both cards hold the same tag: `homestay-lake-pretty-liger`. Above, the first plan lines, crossed out by hand: "without moved". Below, an editor with the `moved` block, then the last plan lines. Grey note: "one moved block for each resource. the readme file needs one too."

```
Plan: 2 to add, 0 to change, 2 to destroy.
```

```
moved {
  from = random_pet.lake_name
  to   = module.lake.random_pet.name
}
```

```
  # random_pet.lake_name has moved to module.lake.random_pet.name
...
Plan: 0 to add, 0 to change, 0 to destroy.
```

- **Accent:** violet behind the last line, `Plan: 0 to add, 0 to change, 0 to destroy.` The arrow is blue.
- **Bubbles:**
  - an: "i know this trick. zero to destroy."

#### `3-08-a-pretend-aws.js`

- **Reader gets:** LocalStack answers like AWS on your own computer, so you can build a bucket with no account and no bill.
- **Caption:** "now the cloud. but first a pretend one, on an\u2019s laptop."
- **People:** linh (left, unsure), an (right, happy).
- **Draw:** a laptop outline. Inside: a paper `providers.tf` with the first block, an arrow to a container box `tf-localstack`, port `4566`, and in it a bucket `homestay-lake-dev`. Outside the laptop a cloud "real aws" with the line to it crossed out. An editor with the second block, and a terminal with the third. Grey notes: "a bucket holds files. each file has a key, its full name." and "stop localstack, and it forgets everything. apply puts the bucket back."

```
provider "aws" {
  region     = "us-east-1"
  access_key = "test"
  secret_key = "test"
  ...
  endpoints {
    s3 = "http://localhost:4566"
    ...
  }
}
```

```
resource "aws_s3_bucket" "lake" {
  bucket = "homestay-lake-dev"
  ...
}
```

```
Apply complete! Resources: 1 added, 0 changed, 0 destroyed.

Outputs:

bucket_arn = "arn:aws:s3:::homestay-lake-dev"
```

- **Accent:** violet behind `http://localhost:4566`. Blue arrow from the paper to the container.
- **Bubbles:**
  - linh: "how much will this cost us?"
  - an: "nothing. it never leaves my laptop."

#### `3-09-a-safe-bucket.js`

- **Reader gets:** a bucket's settings are resources of their own: versioning keeps old copies, and four switches keep the public out.
- **Caption:** "a bucket is easy. a safe bucket needs two more blocks."
- **People:** an (`point` at the switches, happy).
- **Draw:** a big bucket `homestay-lake-dev`. Behind the file `bookings_2020-03.csv` an older copy in grey: "versioning: an overwritten file can come back". On the side a panel of four switches, all on: `block_public_acls`, `block_public_policy`, `ignore_public_acls`, `restrict_public_buckets`, with the title "public access block". An editor with the block. Dashed lines from both settings to the bucket: "bucket = aws_s3_bucket.lake.id".

```
resource "aws_s3_bucket_versioning" "lake" {
  bucket = aws_s3_bucket.lake.id

  versioning_configuration {
    status = "Enabled"
  }
}
```

- **Accent:** violet behind `status = "Enabled"`. No blue.
- **Bubbles:**
  - an: "aws sets the switches on for new buckets. i still write them down."

#### `3-10-fill-the-lake.js`

- **Reader gets:** fileset finds the files, for_each uploads each one, and etag lets Terraform notice when a file changes.
- **Caption:** "three files, one block. and terraform notices when one of them changes."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** left, the folder `data/` with `bookings_2020-01.csv`, `bookings_2020-02.csv`, `bookings_2020-03.csv` and, in grey, `notes.txt` that stays behind. An arrow to the bucket `homestay-lake-dev` with `bronze/bookings/`. An editor with the block. At the bottom, the new line for March on a strip of paper: `301,5,2,2020-03-31 23:00:00,1,26.00`, and a terminal with the plan lines. Labels: at `"*.csv"`: "only these"; at `etag`: "a fingerprint of the content".

```
resource "aws_s3_object" "bookings" {
  for_each = fileset("data", "*.csv")

  bucket = aws_s3_bucket.lake.id
  key    = "bronze/bookings/${each.value}"
  source = "data/${each.value}"
  etag   = filemd5("data/${each.value}")
}
```

```
  # aws_s3_object.bookings["bookings_2020-03.csv"] will be updated in-place
...
Plan: 0 to add, 1 to change, 0 to destroy.
```

- **Accent:** violet behind the `etag` line. Blue arrow from the folder to the bucket.
- **Bubbles:**
  - an: "user 5 booked listing 2 again. row 301."
  - tuan: "daily data is a job for a pipeline, not terraform."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "containers and buckets are resources too"; "data lives outside the container, in a volume"; "prevent_destroy guards what you cannot lose"; "a module is code you write once and call often"; "no etag, no notice when a file changes".
- **Accent:** violet behind "prevent_destroy". No blue.
- **Bubbles:**
  - an (`think:true`): "it works. now everybody wants to use it."

### Chapter 4: not alone anymore (stages 7 to 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about other people: who may do what, one shared state, changes by hand, and review.
- **Caption:** `cChapter('chapter 4', 'not alone anymore', 'more hands touch the lake')`.
- **People:** none.
- **Draw:** one bucket `homestay-lake-prod` in the middle and five arrows pointing at it from the edges, each with a small tag: "analysts", "a pipeline", "tuan", "bao", "a contractor". A padlock hangs on the bucket. Grey note at the bottom: "this is the company\u2019s lake. you can practise all of it on localstack."
- **Accent:** no extra violet. The padlock may be blue.
- **Bubbles:** none.

#### `4-02-names-or-contents.js`

- **Reader gets:** a policy says which action is allowed on which thing, and listing a bucket is a different right from reading its files.
- **Caption:** "the analysts want to read the reports. two rights, on two different things."
- **People:** bao (left, happy), an (right, `point` at the bucket).
- **Draw:** the bucket `homestay-lake-prod` with three files: `gold/daily.csv`, `silver/a.csv`, `bronze/a.csv`. Two cards with lines. Card 1: `s3:ListBucket` on `arn:aws:s3:::homestay-lake-prod`, line to the whole bucket: "see all the names". Card 2: `s3:GetObject` on `arn:aws:s3:::homestay-lake-prod/gold/*`, line only to `gold/daily.csv`: "read these files". An editor with the block. Grey note: "arn = the full name of a thing in aws".

```
statement {
  actions   = ["s3:ListBucket"]
  resources = ["arn:aws:s3:::homestay-lake-prod"]
}

statement {
  actions   = ["s3:GetObject"]
  resources = ["arn:aws:s3:::homestay-lake-prod/gold/*"]
}
```

- **Accent:** violet behind `/gold/*`. No blue.
- **Bubbles:**
  - bao: "can i open the raw files too?"
  - an: "you see their names. you read only gold."

#### `4-03-a-hat-with-rights.js`

- **Reader gets:** a role is a hat with rights on it: the trust policy says who may wear it, the policy says what the wearer may do.
- **Caption:** "a program needs rights too. it does not get a password. it gets a role."
- **People:** an (left, happy), tuan (right).
- **Draw:** a big hat with the tag `homestay-pipeline`. In front of it a door with a list "who may wear it: glue.amazonaws.com", label: "trust policy". From the hat a string with a card hangs down: `s3:PutObject` on `silver/*`, label: "policy: homestay-pipeline-write". The string has the label "attachment". A rough box "a glue job" walks to the door. An editor with the block. Grey note: "glue = an aws service that runs data jobs".

```
resource "aws_iam_role_policy_attachment" "pipeline" {
  role       = aws_iam_role.pipeline.name
  policy_arn = aws_iam_policy.write_silver.arn
}
```

- **Accent:** violet behind "attachment" on the string. No blue.
- **Bubbles:**
  - an: "without the string, the hat can do nothing."
  - tuan: "and only that job may put it on."

#### `4-04-the-star-is-too-much.js`

- **Reader gets:** least privilege means starting from nothing and adding only the rights a job needs.
- **Caption:** "someone wrote a star, to make an error go away. it allows everything."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** two halves. Left, "before": an editor with the first block and arrows from the star to many things: "read payroll", "delete the lake", "every bucket". Right, "after": the real job in three plain lines, each with its right: "list the bucket" `s3:ListBucket` on the bucket; "read bronze" `s3:GetObject` on `bronze/*`; "write silver" `s3:PutObject` on `silver/*`. Under it: "three statements, one job". Grey note at the bottom: "localstack stores this but does not enforce it. real aws does. so read it with care."

```
statement {
  actions   = ["s3:*"]
  resources = ["*"]
}
```

- **Accent:** violet behind `["s3:*"]`. No blue.
- **Bubbles:**
  - tuan: "with that, the loader could delete the whole lake."
  - an: "what does it need? three things. so, three rights."

#### `4-05-one-state-one-lock.js`

- **Reader gets:** a team keeps the state in one shared bucket, and a lock file stops two people from changing it at once.
- **Caption:** "two laptops, two sets of notes? no. one state, in a bucket, with a lock."
- **People:** tuan (left, unsure, at a laptop), an (right, away from the laptop, happy, a bowl of noodles as a simple ellipse with steam).
- **Draw:** in the middle the bucket `homestay-tfstate` with two files: `lake/terraform.tfstate` and `lake/terraform.tfstate.tflock` with a small padlock. an's laptop shows `Enter a value:`. tuan's laptop shows the second block. Above, an editor with the first block. Grey notes: "moving in: terraform init asks to copy the old state. answer yes." and "make this bucket first, private, with versioning."

```
terraform {
  backend "s3" {
    bucket       = "homestay-tfstate"
    key          = "lake/terraform.tfstate"
    region       = "us-east-1"
    use_lockfile = true
  }
}
```

```
$ terraform plan
Error: Error acquiring the state lock
...
  Operation: OperationTypeApply
  Who:       an@an-laptop
```

- **Accent:** violet behind `an@an-laptop`. Blue circle around the `.tflock` file.
- **Bubbles:**
  - tuan: "it says who. an, are you still in there?"
  - an: "sorry! i left an apply waiting."

#### `4-06-adopt-the-old-bucket.js`

- **Reader gets:** an import block puts an existing thing under Terraform, and the code must describe it exactly before you apply.
- **Caption:** "an opens the tags of the bucket from 2019. nobody ever looked. owner: Bao."
- **People:** bao (left, `wave`, unsure), an (right, happy).
- **Draw:** the bucket `homestay-legacy-exports` with two tags, `team = data` and `owner = Bao`. An editor with the first block. Below, two plan lines as two steps. Step 1, "first plan": `Plan: 1 to import, 0 to add, 1 to change, 0 to destroy.`, with the grey note "it would delete the two tags. do not apply!" Step 2, "tags added to the code": `Plan: 1 to import, 0 to add, 0 to change, 0 to destroy.`, tick, "now apply". Grey note: "a plan never mentions a thing that terraform does not know".

```
import {
  to = aws_s3_bucket.exports
  id = "homestay-legacy-exports"
}

resource "aws_s3_bucket" "exports" {
  bucket = "homestay-legacy-exports"

  tags = {
    team  = "data"
    owner = "Bao"
  }
}
```

- **Accent:** violet behind `0 to change` in step 2. No blue.
- **Bubbles:**
  - bao: "that was me. i just clicked create."
  - an: "found you. now it is in the code."

#### `4-07-drift.js`

- **Reader gets:** drift is a change made outside Terraform; one plan shows what changed, the other shows how apply puts it back.
- **Caption:** "a contractor changed production by hand. terraform compares, and sees it."
- **People:** tuan (left, unsure), an (right, `point` at the arrows).
- **Draw:** the bucket `homestay-lake-prod` with a tag `owner = contractor-7` where `owner = An` is crossed out, and a versioning switch turned off. Below, two terminals, one under the other, with the two blocks. Beside the first: "what changed outside: left is before, right is now". Beside the second: "what apply will do: left is now, right is the code". Then a line `$ terraform apply` / `Apply complete! Resources: 0 added, 2 changed, 0 destroyed.`

```
$ terraform plan -refresh-only
...
          ~ "owner" = "An" -> "contractor-7"
...
          ~ status = "Enabled" -> "Suspended"
```

```
$ terraform plan
...
          ~ "owner" = "contractor-7" -> "An"
...
          ~ status = "Suspended" -> "Enabled"
...
Plan: 0 to add, 2 to change, 0 to destroy.
```

- **Accent:** violet behind `"An" -> "contractor-7"`. Blue circle around the arrow `->` of the owner line in the second terminal.
- **Bubbles:**
  - tuan: "versioning is off. in production."
  - an: "the code is right, so i apply. it goes back."

#### `4-08-keep-the-change.js`

- **Reader gets:** when a change made by hand was right, you write it into the code, because only the code keeps it.
- **Caption:** "next week, another change by hand. this one is right."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** a road that splits at a sign "drift: who is right?". Left road "the code": "apply. the real thing goes back." Right road "the change": "edit the code." Both end at a small house "No changes." On the right road, an editor with the first block and its new line. Below, a terminal with the second block (before the edit) and `$ terraform plan` / `No changes. Your infrastructure matches the configuration.` (after the edit). Grey note: "terraform apply -refresh-only updates the state. it does not edit your code."

```
  tags = {
    team        = "data"
    owner       = "An"
    cost_center = "FIN-42"
  }
```

```
          - "cost_center" = "FIN-42" -> null
```

- **Accent:** violet behind `cost_center = "FIN-42"` in the code. The right road's arrow is blue.
- **Bubbles:**
  - linh: "our accountant added that tag, for the bill."
  - an: "then it belongs in the code. terraform cannot guess that."

#### `4-09-a-plan-you-can-review.js`

- **Reader gets:** a saved plan is a file, so the plan a colleague approved is exactly the plan that gets applied.
- **Caption:** "in a team, somebody reads the plan before it happens."
- **People:** tuan (left, happy, with a stamp), an (right, happy).
- **Draw:** a conveyor belt with five stations: "pull request", "checks", "plan", "review", "apply". Under "checks", small: `terraform fmt -check`, `terraform validate`, `terraform test`. A file `release.tfplan` rides from "plan" past tuan's stamp to "apply". Below, a terminal with the block. Grey notes: "no question this time: the file is the answer" and "a plan file can hold secrets. never in git."

```
$ terraform plan -out=release.tfplan
...
Plan: 1 to add, 0 to change, 0 to destroy.
$ terraform show release.tfplan
...
$ terraform apply release.tfplan
Apply complete! Resources: 1 added, 0 changed, 0 destroyed.
$ terraform apply release.tfplan
Error: Saved plan is stale
```

- **Accent:** violet behind `-out=release.tfplan`. No blue.
- **Bubbles:**
  - tuan: "one to add, none to destroy. approved."
  - an: "using it twice does not work. it is stale."

#### `4-10-a-test.js`

- **Reader gets:** terraform test checks that good values give the right result and bad values are refused, without building anything.
- **Caption:** "an wants to know that the rules still work next year. so an writes a test."
- **People:** an (`wave`, happy).
- **Draw:** an editor `tests/naming.tftest.hcl` with the first block, 38px, the two runs one under the other (they do not fit side by side). Leave out the blank lines inside a run if you need the space. Keep an small, `s` 0.45, beside the terminal. Labels: at `command = plan`: "only plans. builds nothing."; at `assert`: "a good value: this must be true"; at `expect_failures`: "a bad value: this must be refused". Below, a terminal with the second block.

```
run "names_the_dev_bucket" {
  command = plan

  variables {
    environment = "dev"
  }

  assert {
    condition     = output.bucket_name == "homestay-lake-dev"
    error_message = "The dev bucket has the wrong name."
  }
}

run "refuses_a_typo" {
  command = plan

  variables {
    environment = "prd"
  }

  expect_failures = [var.environment]
}
```

```
$ terraform test
tests/naming.tftest.hcl... in progress
  run "names_the_dev_bucket"... pass
  run "refuses_a_typo"... pass
...
Success! 2 passed, 0 failed.
```

- **Accent:** violet behind `expect_failures`. No blue.
- **Bubbles:**
  - an: "if someone deletes the check, this test fails."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "give each job only the rights it needs"; "one shared state, with a lock"; "import what already exists"; "drift: put it back, or put it in the code"; "apply the plan that was reviewed".
- **Accent:** violet behind "only the rights it needs". No blue.
- **Bubbles:**
  - an (`think:true`): "i think i can answer linh now."

### Epilogue

#### `5-01-can-we-make-a-second-one.js`

- **Reader gets:** with everything written down, a second copy is the same code with another value and its own state.
- **Caption:** "epilogue: linh asks the same question again"
- **People:** linh (left, happy), an (right, `wave`, happy), bao small in the background, happy.
- **Draw:** one module box `modules/lake` in the middle, with small tags on it: "bucket", "versioning", "no public access", "3 files", "policy", "role", "attachment" (9 resources). Two folders call it: `dev/` and `prod/`, each with its own small notebook "state". From them two equal buckets: `homestay-final-dev` and `homestay-final-prod`. Below, a terminal titled `prod` with the block. Grey note: "this run is on localstack: 000000000000 is its account number. on a real account: first a budget alert, and no keys in the code."

```
$ terraform apply
...
Apply complete! Resources: 9 added, 0 changed, 0 destroyed.

Outputs:

bucket_name = "homestay-final-prod"
role_arn = "arn:aws:iam::000000000000:role/homestay-final-prod"
```

- **Accent:** violet behind `9 added`. No blue.
- **Bubbles:**
  - linh: "who made this? can we make a second one?"
  - an: "it is all in this folder. the second one is there."
  - bao (`think:true`): "so much better than my way."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you type these commands yourself.
- **Caption:** "the end" by hand at about 130px, then "reading is a start. now run your own plan." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with three lines: `$ terraform init`, `$ terraform plan`, `$ terraform apply`. Under it, 50px: "the course: learn terraform", then "marklearndata.com/courses/#terraform" on its own line, then in grey "10 stages, on your own computer. no cloud account and no bill."
- **Accent:** violet behind the web address. No blue.
- **Bubbles:** none.

(The full link is https://marklearndata.com/courses/#terraform.)

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every line of code and output with this brief, character by character: quotes, brackets,
dots, underscores, `->`, `-/+`, `${...}`, `\n`, numbers. Check that aligned `=` signs line up.
Count the violet swipes (one at most) and blue marks (one at most).
Re-render until clean (usually two passes).

## Build the PDF

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/terraform/images pdfs/terraform-comic.pdf
```

It binds every PNG in `comics/terraform/images/` in file-name order. Page artists do not run this. After
adding or removing a page, also update the `<img>` list in `comics/terraform/index.html`.
