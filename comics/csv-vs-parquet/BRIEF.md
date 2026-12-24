# CSV vs Parquet

Card text: The same bookings, saved twice: a CSV that anyone can read, and a smaller Parquet file that lets a query skip what it does not need. Look inside both, then choose.

Course: `python`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

hoa (marketing) sends the bookings as a CSV. an (analyst) can read it with bare eyes. tuan (engineer) gets a file
like this every night and asks if CSV is good enough to keep. First the CSV shows its weak side: it does not say
what its values are. Then the team saves ten million bookings both ways, looks inside the small file, and finds
three reasons to like it: repeated words are stored once, one column can be read alone, and whole groups of rows
can be skipped. Then hoa tries to open it and cannot. Page 1-10 decides.

Two pictures come back on most pages. A CSV is a long sheet of text lines. A Parquet file is a chest: every shelf
is a row group, every drawer is a column chunk, and the strip at the bottom is the footer. On 1-07 one column of
drawers is violet, on 1-08 five shelves are violet: the two ways to read less.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | the sheet next to the chest, the same eight bookings | which one do i keep? |
| 1-01 | one wide editor window, three people | can we keep every night's file like this? |
| 1-02 | one line of text, two readers under it | is there a file that keeps the types? |
| 1-03 | two boxes drawn to scale, a person between them | the same rows. why is it smaller? |
| 1-04 | a small table, and under it the chest, nobody | what is in one drawer? |
| 1-05 | one open drawer, zoomed in | how does a reader know where each drawer is? |
| 1-06 | the end of the chest, pulled out to a card as wide as the page | what does the list buy us? |
| 1-07 | two bars to scale, sheet and chest under them | and if i need only some rows? |
| 1-08 | one tall stack of 82 thin shelves, five of them zoomed | is Parquet always better? |
| 1-09 | three small scenes from top to bottom | how do i decide? |
| 1-10 | two wide boxes with "take this when" | |
| 1-11 | a short list | |

## Data

Two files. Say which one a page shows.

**hoa's file**: `bookings.csv`, 400 rows, 12 columns. Checked with DuckDB 2.0.1 on 2026-12-24.

| id | created_at | check_in | nights | platform | state | amount_vnd | city_name of the home |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 41 | 2019-12-31 08:06 | 2020-01-06 | 4 | ios | cancelled | 5,400,000 | Da Lat |
| 42 | 2019-12-31 16:24 | 2020-01-05 | 5 | web | checked_out | 3,000,000 | Hanoi |
| 43 | 2020-01-04 09:12 | 2020-01-13 | 5 | web | checked_out | 3,000,000 | Hanoi |
| 44 | 2020-01-04 10:30 | 2020-01-14 | 1 | web | checked_out | 1,500,000 | Hanoi |
| 45 | 2020-01-08 17:47 | 2020-01-31 | 3 | ios | cancelled | 1,800,000 | Hanoi |
| 46 | 2020-01-09 09:13 | 2020-02-13 | 6 | web | checked_out | 6,600,000 | Ho Chi Minh City |
| 47 | 2020-01-09 14:50 | 2020-01-27 | 3 | android | checked_out | 2,400,000 | Hoi An |
| 48 | 2020-01-09 21:01 | 2020-01-24 | 2 | android | checked_out | 2,800,000 | Hanoi |

The footer of the same 400 rows saved as Parquet by DuckDB, read with `parquet_metadata()`. One row group, 12 chunks.
"starts at" is the first page of the chunk.

| column | type | smallest | largest | starts at byte |
| --- | --- | --- | --- | --- |
| id | int64 | 1 | 400 | 4 |
| created_at | timestamp | 2019-11-05 | 2020-06-29 | 3178 |
| state | text | cancelled | pending | 8027 |
| amount_vnd | int64 | 350000 | 11700000 | 8250 |

**The big file**: 10 million made-up bookings, 13 columns. Sizes and counts are in `comics/BRIEF.md` under "Measured
numbers". Never show one of its rows. The dates of its row groups follow from the SQL there (122,880 rows a group,
46,720 in the last one):

| row group | first created_at | last created_at |
| --- | --- | --- |
| 40 | 2019-12-17 | 2019-12-26 |
| 41 | 2019-12-26 | 2020-01-04 |
| 42 | 2020-01-04 | 2020-01-13 |
| 43 | 2020-01-13 | 2020-01-22 |
| 44 | 2020-01-22 | 2020-01-31 |
| 45 | 2020-01-31 | 2020-02-09 |
| 46 | 2020-02-09 | 2020-02-18 |

Made up, and marked on the page: the guest list with the phone number (1-02). `users.csv` has no phone numbers.

## Sources

| Page | Claim | Source |
| --- | --- | --- |
| 1-02 | a CSV holds records of text fields, and nothing in the format names a type | RFC 4180, https://www.rfc-editor.org/rfc/rfc4180 |
| 1-02 | a spreadsheet removes the 0 at the start of a phone number | https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7 |
| 1-02 | another reader keeps the 0 and reads 03/04/2020 as 3 April | run with DuckDB 2.0.1: phone becomes text, the date becomes 2020-04-03 |
| 1-03, 1-05, 1-07, 1-08 | sizes, bytes read, row groups | measured, `comics/BRIEF.md` |
| 1-03 | Parquet compresses its columns, the CSV is not zipped | `parquet_metadata()` of the big file: every chunk is SNAPPY, the default of DuckDB |
| 1-03 | Parquet is a column-oriented file format | https://parquet.apache.org/docs/overview/ |
| 1-04 | row group, column chunk | https://parquet.apache.org/docs/concepts/ |
| 1-05 | one dictionary per column chunk, codes as small integers, plain encoding when the dictionary grows too big | https://parquet.apache.org/docs/file-format/data-pages/encodings/ |
| 1-06 | the metadata is written after the data, and readers read it first | https://parquet.apache.org/docs/file-format/ |
| 1-06 | schema and row groups are required in the footer, statistics are optional | https://github.com/apache/parquet-format/blob/master/src/main/thrift/parquet.thrift |
| 1-07, 1-08 | a reader skips columns (projection pushdown), and skips row groups by smallest and largest value (row group pruning) | https://arrow.apache.org/blog/2022/12/26/querying-parquet-with-millisecond-latency/ |
| 1-08 | mix the dates, and no shelf can be skipped | measured: the same 10 million dates in random order (`ORDER BY hash(id, 'mix')`), 82 of 82 row groups can hold January 2020 |
| 1-09 | many small files are slow, most of all in columnar formats | https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html |
| 1-09 | the file starts with `PAR1`, and the footer closes it | https://parquet.apache.org/docs/file-format/ |

## Pages

Reader gets, the same sentences as in the page scripts:

- `0-01-cover`: a CSV keeps the bookings as lines of text that people can read. Parquet keeps the same bookings as packed columns, made for engines.
- `1-01-hoa-sends-a-file`: a CSV is plain text: one line per booking, and a comma between the values. Any editor opens it, and a person can read it with bare eyes.
- `1-02-what-csv-forgets`: a CSV has no schema, no list of types. Each reader guesses them: a phone number can lose its first 0, and 03/04 is March or April.
- `1-03-two-sizes`: the same ten million bookings take 932 MB as CSV and 233 MB as Parquet, a columnar file format: it keeps the values of one column together. For our bookings that is four times smaller.
- `1-04-inside-parquet`: a Parquet file is cut into row groups. Inside a row group each column has its own column chunk. A footer at the end says where everything is.
- `1-05-say-it-once`: with dictionary encoding a column chunk stores each city name once, in a short list, and then only a small code per row.
- `1-06-start-at-the-end`: a reader opens the footer first. It holds the schema (names and types), the place of each column chunk, and often its smallest and largest value.
- `1-07-one-column`: to add up one column, a CSV is read from the first line to the last. In Parquet only the chunks of that column are read. This is projection pushdown.
- `1-08-skip-a-group`: a question about one month skips every row group whose smallest and largest date show that it cannot match. This is row group pruning, and it needs a file in date order.
- `1-09-where-parquet-hurts`: Parquet is hard to use by hand: a text editor cannot show it, adding one row usually means a new file, and thousands of tiny files are slow.
- `1-10-which-one-when`: take CSV for a small file that a person will open. Take Parquet for anything that programs, such as a data pipeline, read more than once.
- `1-11-what-an-learned`: CSV is text for people and has no types. Parquet keeps the types, packs each column, and lets a query skip most of the file. Hand over small files as CSV, keep the big ones as Parquet.

| Page | Caption | People and bubbles | Drawing and data |
| --- | --- | --- | --- |
| 0-01-cover | "the same bookings. who will read them?" | an, no bubble | bookings 41 to 48 with id, nights, platform, amount_vnd: as lines on a sheet, and in the drawers of a chest. A small query window takes only the amount_vnd column (violet) |
| 1-01-hoa-sends-a-file | "hoa sends the bookings as a CSV. an can read it with bare eyes." | hoa, marketing: "i can open it anywhere." an, analyst: "no special tool needed." tuan, engineer: "i get one a night. keep all as CSV?" | an editor window with the header and rows 41 to 46 of `bookings.csv`, exactly as in the file |
| 1-02-what-csv-forgets | "but the file never says what a value is. so every reader guesses." | an: "one file, two answers. it has no schema: no list of the types." | `mai,0901234567,03/04/2020` on top. A spreadsheet with US dates shows 901234567 and march 4, "one database" 0901234567 and 3 april (databases differ, so not "a database"). "what if hoa sends a guest list too?" marks it as made up |
| 1-03-two-sizes | "what if we had ten million bookings? tuan saves them two ways." | tuan: "the same rows. nothing is missing." | two files of the same width, their heights to scale: 932 MB and 233 MB. In grey: Parquet compresses its columns, the CSV here is not zipped |
| 1-04-inside-parquet | "what is inside the small one? think of a chest: shelves and drawers." | nobody | bookings 41 to 44 as a table, then the same rows in two row groups of two rows, with the footer. A blue arrow names one column chunk. In grey: the real groups hold up to 122,880 rows, 82 groups |
| 1-05-say-it-once | "one reason it is small: a drawer says each city only once." | tuan: "every row group has its own list. but ids never repeat. no list helps there." | the cities of bookings 41 to 48 as text, and as a dictionary of six names plus the codes 4 0 0 0 0 3 2 0. Both lists go on ("and so on", ". . ."), because the six names come from all rows of the drawer. 82 MB and 3.8 MB |
| 1-06-start-at-the-end | "how does a reader find a drawer? it opens the end of the file first." | an: "here is the schema: every name and type. no guessing." | hoa's file as Parquet, its footer pulled out to a card (table above, all five columns, the amount_vnd row violet). Two steps: read the footer, go to byte 8250 |
| 1-07-one-column | "now add up the prices. how much of each file must we read?" | an: "and the answer came about 60 times faster." | a blue line reads the whole sheet, one column of drawers is violet. Two bars to scale: 932 MB and 8.8 MB |
| 1-08-skip-a-group | "and the bookings made in january 2020? most shelves stay shut." | tuan: "only because the file is in date order. mix the dates, and no shelf can be skipped." | all 82 row groups as thin shelves, 41 to 45 violet. Close up: groups 40 to 46 with their dates |
| 1-09-where-parquet-hurts | "so always Parquet? no. three things are harder with it." | hoa: "i cannot read this." tuan: "i join them into big files." | an editor with `PAR1` and scribbles; a CSV with one more line next to a finished Parquet file; 24 tiny files |
| 1-10-which-one-when | "ask who opens the file next: a person, or a program?" | tuan: "so i take the nightly CSV, set the types once, and keep it as Parquet." | two wide boxes, sheet and chest, each with "take this when". The violet is on the question in the caption, not on one of the two |
| 1-11-what-an-learned | "what an learned" | an | three takeaways (types are a guess, the footer lets a query skip, which one when), and "in one breath:" |
