# Short comic: "Traditional vs cloud warehouse"

Card text: A traditional warehouse is bought for its worst day, disks and processors together; a cloud one is rented in parts. Twelve pages to choose between them.

One short comic of the series. The files, the format, the page rules and the data are in `comics/BRIEF.md`.
Course behind the last link: `snowflake`.

**The answer:** both split a query over many machines. The traditional one is bought and sized for the worst
day, with disks and processors tied together. The cloud one is rented, and storage and compute grow separately.

**The story:** linh must sign an order for a warehouse before the first row is loaded. The team looks at what one
buys, what hurts later, what renting changes and what it does not change. On 1-10 linh decides.

## Words and signs

- "the box": the traditional warehouse, a box of machines a company buys (named on 1-01). "machine": one computer in it. "warehouse" always means the whole
  system, never one group of compute as in the Snowflake product. The rented part is "compute" or "machines".
- A machine of the box is one `rect()` with a processor in the upper half and a disk (a small `cyl()`) in the
  lower half. In the cloud the same processor stands alone, and the rows sit in one `cyl()`.
- Glued disks are the usual design of a bought warehouse, not the only one: write "usually".
- No prices, no launch dates of any product.
- Counts of machines are made up. Each such page says "what if", "a drawing, not real counts" or the like in grey.

## Sources

| Key | Source | What it supports |
| --- | --- | --- |
| RA3 | https://aws.amazon.com/blogs/aws/amazon-redshift-update-next-generation-compute-instances-and-managed-analytics-optimized-storage | 3 December 2019: before RA3 nodes, compute and storage of Redshift were tied together; now storage grows without more machines |
| SF | https://docs.snowflake.com/en/user-guide/intro-key-concepts | central storage, MPP compute; cannot run on a company's own machines |
| SF-WH | https://docs.snowflake.com/en/user-guide/warehouses-overview | compute is billed per second while it runs (at least 60 seconds per start), and can stop when idle |
| BQ | https://cloud.google.com/bigquery/docs/storage_overview | storage and compute are separate and grow on their own; column storage |
| DIST | https://docs.aws.amazon.com/redshift/latest/dg/t_Distributing_data.html | each node has its own disk and memory; rows are spread evenly; all nodes work on one query |
| RESIZE | https://docs.aws.amazon.com/redshift/latest/mgmt/resizing-cluster.html | adding nodes redistributes the data |
| WLM | https://docs.aws.amazon.com/redshift/latest/dg/cm-c-implementing-workload-management.html | a long query can slow the others; queues share out the machines |
| SN | https://en.wikipedia.org/wiki/Shared-nothing_architecture | one node = processor, memory and storage; common for data warehouses; not the only design |
| DBC | https://en.wikipedia.org/wiki/DBC_1012 | an MPP database computer of the early 1980s, each processor with its own disk |
| BERK | https://www2.eecs.berkeley.edu/Pubs/TechRpts/2009/EECS-2009-28.html | 1000 servers for one hour cost no more than one server for 1000 hours |
| SQL | https://en.wikipedia.org/wiki/SQL | SQL comes from the 1970s |
| KIM | https://en.wikipedia.org/wiki/Ralph_Kimball | "The Data Warehouse Toolkit", 1996 |
| CST | https://en.wikipedia.org/wiki/C-Store | C-Store paper, 2005: data stored by column |
| TDWI | https://tdwi.org/articles/2015/11/17/mpp-data-warehouses-in-the-cloud.aspx | MPP warehouses moved to the cloud, so MPP is older |
| CSV | `bookings.csv` of `learn_data_modeling` | the sums on 1-03 |

## Pages

No two neighbours share a composition. It stands in brackets.

### `0-01-cover`
- **Reader gets:** a traditional warehouse is bought as one block, disks and processors tied together, and a cloud warehouse is rented in parts, with storage apart from compute.
- **Text:** the title, and one line: "bought whole, or rented in parts?"
- **Draw:** [two halves] left: a tight wall of four machines in one thick frame. Right: one store, and beside it three separate processors, two of them grey and dashed (not rented now). an stands between and looks.

### `1-01-pick-a-size-today`
- **Reader gets:** a traditional warehouse is bought before the first row is loaded, so its size is a guess about the next years.
- **Caption:** "linh wants a data warehouse. / the traditional way: buy a box of machines."
- **People:** linh, founder (unsure, thinks); tuan, engineer.
- **Draw:** [linh large at the left, one big paper at the right] an order form: "one warehouse, to keep for years"; rows loaded so far, 0; rows in three years, "?"; machines, an empty field (violet); signature line. Beside it in grey: "a data warehouse: one database for all our reports".
- **Bubbles:** linh: "how big will we be in three years?" tuan: "nobody knows. but the form wants a number today."
- **Source:** no claim beyond the plan item.

### `1-02-the-worst-day`
- **Reader gets:** a bought warehouse is sized for its peak, so most of its machines stand idle in a normal week: this is called overprovisioning.
- **Caption:** "what if tet week needs ten machines, and a normal week two?"
- **People:** linh (unsure), tuan.
- **Draw:** [full-width grid] nine weeks across, ten machines high. Used cells are hatched: 2 in each normal week, 10 in tet week. The other cells are empty and grey. Labels: "10 bought", "2 busy", "8 idle" (violet).
- **Bubbles:** linh: "so eight of them do nothing?" tuan: "most weeks, yes. in tet week we need all ten."
- **Also on the page:** "bigger than most weeks need: overprovisioning".
- **Grey:** "made-up weeks, not our real ones". (The bookings show no tet peak, so no real counts here.)
- **Source:** BERK (over-provisioning).

### `1-03-inside-the-box`
- **Reader gets:** each machine owns a slice of the rows and has its own processor, and all of them work on one query at once: massively parallel processing, MPP.
- **Caption:** "inside the box: four machines / answer one question together."
- **People:** an, analyst.
- **Draw:** [top to bottom] a query window `SELECT sum(amount_vnd) FROM bookings WHERE state = 'checked_out'`; four machines, each with its slice and its own sum; the four sums meet in one total (violet). "MPP: massively parallel processing".
- **Data (CSV):** bookings 1 to 100: 283,850,000; 101 to 200: 269,550,000; 201 to 300: 275,450,000; 301 to 400: 164,900,000; total 993,750,000.
- **Bubble:** an: "each one adds up its own rows. the last step is easy."
- **Source:** DIST, SN.

### `1-04-glued-together`
- **Reader gets:** in a shared-nothing warehouse, one more disk means one more processor, and the rows must be spread again over all machines.
- **Caption:** "the disks are full. the processors are half asleep."
- **People:** an, tuan.
- **Draw:** [machines low on the page, the new one comes from the right] four machines, processor resting; a fifth arrives. In each old disk "100" is struck out and "80 rows" stands under it. A line picks up "20 rows" from each and one arrow brings them to the new machine, which has 80 (violet).
- **Bubbles:** an: "can we add only a disk?" tuan: "usually not. a disk comes with a processor."
- **Also on the page:** "the rows are dealt out again, over all five." and "each machine keeps its own rows: shared-nothing".
- **Grey:** "a drawing, not real counts".
- **Source:** RA3, RESIZE, SN.

### `1-05-one-box-for-everyone`
- **Reader gets:** in one box every job shares the same machines, so a big load can slow down a small dashboard: this is called resource contention.
- **Caption:** "month end. two jobs want the same four machines."
- **People:** bao, sales (left, in front of a screen); tuan (right).
- **Draw:** [side by side] left: bao's dashboard window "sales", "loading ..."; right: the box seen from the front, four processor bars: almost all "month-end load" (hatched), a thin strip "bao" (violet).
- **Bubbles:** bao: "it was fast yesterday." tuan: "we can keep a share for you. then my load takes longer."
- **Also on the page:** "this is resource contention".
- **Grey:** "a made-up day: what if we buy the box?".
- **Source:** WLM.

### `1-06-cut-the-glue`
- **Reader gets:** in the cloud the rows sit in cheap shared storage and compute is rented beside it, so each one grows alone: separation of storage and compute.
- **Caption:** "in the cloud, the disk and the processor come apart."
- **People:** an.
- **Draw:** [two rows, before and after] row "more rows": the store grows, two processors stay two. Row "more work": the store stays, two processors become ten. Violet behind "separation of storage and compute".
- **Bubble:** an: "bao's dashboard can get its own machines, apart from the load."
- **Grey:** "a drawing, not real counts" and "not every cloud warehouse began like this: redshift split them in december 2019."
- **Source:** SF, BQ, RA3.

### `1-07-ten-for-one-hour`
- **Reader gets:** on rented compute, ten machines for one hour cost the same as one machine for ten hours, and a job that splits well is done nine hours earlier: elasticity.
- **Caption:** "say you pay per machine, per hour. / how many machines do you take?"
- **People:** linh, tuan.
- **Draw:** [chart: hours across, machines up] a row of ten blocks (one machine, ten hours) and a column of ten blocks (ten machines, one hour). In grey: "one block: one machine for one hour". A blue arrow: "done 9 hours earlier". Violet: "10 blocks each: the same bill".
- **Bubbles:** linh: "ten machines sound expensive." tuan: "for one hour. then we give them back."
- **Also on the page:** "grow, then shrink: elasticity".
- **Grey:** "a made-up job that splits well into ten parts". Real bills differ: Snowflake counts seconds (SF-WH), so the page says "say you pay".
- **Source:** BERK, SF-WH.

### `1-08-what-is-not-new`
- **Reader gets:** SQL, MPP, star schemas and column storage are all older than the cloud warehouse.
- **Caption:** "so what did the cloud invent? not these four."
- **People:** hoa, marketing; an.
- **Draw:** [two by two] four small drawings, each with its age (the star: bookings with homes, guests and dates; the columns: bookings 44, 45 and 46): SQL, "from the 1970s"; "many machines (MPP)", "from the 1980s"; star schema, "in a book from 1996"; column storage, "in a paper from 2005". Under them, violet: "what changed: you rent it, and each part can grow alone".
- **Bubbles:** hoa: "so i can still use SQL?" an: "yes. and we can still draw a star."
- **Source:** SQL, DBC, TDWI, KIM, CST. The years say "it was there by then", not "invented in". Two pages of Wikipedia give 1983 and 1984 for the first Teradata machine, so the page says 1980s.

### `1-09-the-bill-changes-shape`
- **Reader gets:** a bought box costs about the same whether it works or rests, and a rented one usually follows use, so a dashboard that refreshes all night is on the bill.
- **Caption:** "one day on the bill, hour by hour."
- **People:** bao (unsure), an.
- **Draw:** [chart: 24 hours] bars for the rented compute ("rented: it usually follows use"), high from 8 to 18, low but never zero from 0 to 7 and 19 to 23. A flat blue line: "bought: the same all day". Violet behind the night bars: "a dashboard refreshes, nobody looks".
- **Bubbles:** bao: "at 3 at night i was asleep!" an: "your dashboard was not. let it rest too."
- **Grey:** "a drawing, not real costs".
- **Source:** SF-WH.

### `1-10-which-one-when`
- **Reader gets:** take a traditional warehouse when data must stay in the building or steady, full work runs on machines already paid for; rent in the cloud when the work changes, the team is small or you start new.
- **Caption:** "which one, and when?"
- **People:** linh (happy, waves), under the panels at the left.
- **Draw:** [two panels] left "traditional: buy the box, or keep it", a small machine wall, take this when: "data must stay in the building" / "the work is steady and full, on machines already paid for". Right "cloud: rent the parts", store and processors, take this when: "the work goes up and down" / "the team is small: nobody to fix disks" / "you start new, and nobody knows the size".
- **Bubble:** linh: "we start new, and nobody knows our size. we rent."
- **Source:** SF for "must stay in the building". The rest follows from 1-02, 1-04 and 1-09.

### `1-11-what-an-learned`
- **Reader gets:** both kinds split a query over many machines; you buy the traditional one for its worst day, and rent the cloud one in parts that grow alone.
- **Text:** "what an learned" / 1 "a box is bought for its worst day. on quiet days, much of it rests." / 2 "splitting one query over many machines is old. the cloud rents them out." / 3 "rented compute can grow for an hour. it must also learn to stop." / "in one breath:" "a traditional warehouse usually ties storage and compute together in machines you own, while most cloud ones separate them and you rent what you use."
- **Bubble:** an (happy, waves): "buy for the peak, or rent for the hour."
- **Source:** the pages before it.
