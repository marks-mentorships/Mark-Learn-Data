# Kimball vs Inmon

Card text: Inmon builds one tidy warehouse for the whole company first. Kimball builds one star at a time and ties the stars together with shared tables.

One of the short comics: `comics/BRIEF.md` holds the shared rules. The course is `data-modeling`.

## The answer

Inmon builds one tidy warehouse for the whole company first and makes team marts from it. Kimball builds one
star per business process and ties the stars together with shared dimensions.

## Story

linh wants one warehouse for every team. tuan has read Inmon's book, an has read Kimball's. tuan draws the first
plan (1-03 to 1-05) and linh sees the wait. an draws the second plan (1-06 and 1-07) and linh sees the risk. Then they
put booking 44 in both (1-08), look at a third plan (1-09) and choose (1-10).

What the pages must not say:

- "top-down" or "bottom-up". Dataversity calls Kimball bottom-up. The Kimball Group uses both words for its own plan.
- "normal form against star". Inmon's marts can be stars. The differences are what is built first and where the
  detail rows live (S3).
- that Kimball has no plan for the whole company, or that Inmon needs everything finished on one day. Both plan
  for the whole company and both may build in steps (S3).

## Sources

- S1: a short history of data warehousing, https://www.dataversity.net/articles/a-short-history-of-data-warehousing/
- S2: Kimball Group, bus architecture, https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/kimball-data-warehouse-bus-architecture/
- S3: Margy Ross of the Kimball Group compares both plans, https://www.kimballgroup.com/2004/03/differences-of-opinion/
- S4: Inmon compares both plans, https://williaminmon.substack.com/p/a-tale-of-two-architectures-kimball
- S5: Kimball Group, conformed dimensions, https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/
- S6: data vault terms, https://www.databricks.com/glossary/data-vault and https://en.wikipedia.org/wiki/Data_vault_modeling
- S7: when to use a data vault, https://docs.getdbt.com/blog/data-vault-with-dbt-cloud
- S8: dbt project structure, https://docs.getdbt.com/best-practices/how-we-structure/2-staging and https://docs.getdbt.com/best-practices/how-we-structure/4-marts
- S9: first editions, https://openlibrary.org/books/OL1560174M (Inmon, 1992) and https://openlibrary.org/isbn/0471153370 (Kimball, 1996)

## Data

All rows come from `data/*.csv` of `learn_data_modeling`, checked with DuckDB 2.0.1 on 2026-12-24.

- Booking 44: guest 5 Jia Koh (SG), listing 2 Lake View Studio, city 1 Hanoi, VN, 1 night, web, checked_out,
  1,500,000. Payment 59, full, 1,500,000. Review 15, rating 5.
- Finished stays (`checked_out`): 310 bookings, 993,750,000. By platform: ios 471,950,000, web 293,350,000,
  android 228,450,000. By city: Hanoi 287,300,000, Hoi An 235,250,000, Ho Chi Minh City 156,250,000,
  Da Lat 144,750,000, Da Nang 144,550,000, Singapore 25,650,000. Both lists add up to 993,750,000.
- By month of booking (`created_at`, not check-in): 2020-02 172,000,000, 2020-03 207,650,000, 2020-04 181,650,000.
- Finished stays in Vietnam: 968,100,000. The same with bookings, listings, cities and countries (4 tables), and with
  a fact table and a listing dimension that holds city and country (2 tables).
- Rows: bookings 400, payments 563, reviews 181.
- Lake View Studio, price per night: 1,500,000 from 2019-10-09, 1,400,000 from 2020-02-10.
- Made up, and the page says so: the three spellings of Jia Koh on 1-03.

## Pages

### 0-01-cover
Reader gets: Inmon and Kimball are two plans for one data warehouse: the middle first, or star by star.
Text: "Kimball vs Inmon" and "two plans for one warehouse".
Drawing: left, Kimball: three sources, three stars that stand on one bar of shared tables. Right, Inmon: three sources, one cylinder, three marts. Under them an, linh and tuan.
Source: S3.

### 1-01-two-books
Reader gets: a company that wants one data warehouse for every team can follow one of two classic books, Inmon's from 1992 or Kimball's from 1996.
Caption: linh wants one warehouse for every team. two books say how.
Drawing: two big books with title, author and year. tuan stands under Inmon's, an under Kimball's, linh between them.
Bubbles: linh, founder: "which one do we follow?" tuan, engineer: "i have read this one." an, analyst: "i have read that one."
Source: S1, S9. Some sources give 1990 for Inmon's book; the library record of the first publisher says 1992.

### 1-02-same-goal
Reader gets: Inmon and Kimball want the same thing, one answer per question for the whole company; they differ in what you build first and which tables people query.
Caption: both books want the same thing: one question, one answer.
Drawing: two boxes at the top, one per book, each with "build first" and "people ask". Two arrows meet in one screen: finished stays, 993,750,000 VND.
Inmon: build first "one central warehouse", people ask "marts made from it". Kimball: build first "one star", people ask "the stars".
Bubbles: linh: "so where do they differ?" an: "in what we build first, and in which tables you ask."
Source: S3.

### 1-03-inmon-the-middle-first
Reader gets: Inmon first brings every source into one central warehouse in third normal form (3NF): each guest, home and booking is stored once for the whole company.
Caption: Inmon: first build the middle, for the whole company.
Drawing: three source papers with three spellings of one guest, arrows into one big cylinder. In it three tables with one row each: guests, listings, bookings.
Data: the app "Jia Koh", payments "KOH JIA", help desk "jia k." (made up, the page says so). guests 5, Jia Koh, SG. listings 2, Lake View Studio, city id 1. bookings 44, guest 5, listing 2, 1,500,000.
Under the cylinder: "third normal form: every fact is stored once".
Bubbles: tuan: "three spellings go in. one guest comes out." linh: "so every team means the same guest."
Source: S1 and S3 (third normal form), S4 (data from the sources is recast into one company form).

### 1-04-inmon-then-marts
Reader gets: in Inmon's plan each team gets a data mart made from the central warehouse, and that mart may well be a star schema.
Caption: then every team gets its own mart, made from the middle.
Drawing: the cylinder at the top, three arrows down: marketing by platform, sales as a small star (stays with date, guest and listing), finance by month booked. Labels: "finished stays, VND by platform" and "finished stays, 2020, VND by month booked".
Data: ios 471,950,000, web 293,350,000, android 228,450,000. 2020: feb 172,000,000, march 207,650,000, april 181,650,000.
Bubbles: bao, sales: "look, mine is a star!" tuan: "a mart may be a star. the middle stays in normal form."
Source: S3 (marts by department, dimensional), S4 (the warehouse is the only source of the marts).

### 1-05-inmon-good-and-hard
Reader gets: every mart agrees because all of them share one source, the single version of the truth, but the first mart usually waits until the teams agree on the middle.
Caption: good: the marts agree. hard: linh usually has to wait.
Drawing: top, two slips with the same total from two marts, "later: two marts, one number, from the same middle". Under them a checklist, "today: the teams still have to agree", two of three ticked, and an empty dashed box "the first mart, not yet".
Data: by platform 993,750,000 VND = by city 993,750,000 VND. List: what is one guest? what is one home? (ticked) what is one booking? (open).
Bubbles: linh: "when do i get my number?" tuan: "when we agree. then it stays right for everyone."
Source: S4 (single version of the truth; not easy or fast to build), S3 (both plans may build in steps, so the list holds only what the first mart needs).

### 1-06-kimball-one-process
Reader gets: Kimball starts with one business process, such as bookings, as one star schema that people can use right away; then the next process, then the next.
Caption: Kimball: take one process. build its star, use it, then add the next.
Drawing: a staircase with three steps. On step 1 the star of bookings in ink. On steps 2 and 3 payments and reviews, grey and dashed.
Data: bookings 400 rows, payments 563 rows, reviews 181 rows.
Bubbles: linh: "i can ask my first question after step 1?" an: "yes. the other stars come one by one."
Source: S2 (one business process at a time), S3 (built by process, not by department).

### 1-07-kimball-the-glue
Reader gets: conformed dimensions, one shared listing table and one shared date table for every star, make the stars agree; Kimball calls the whole plan the bus architecture.
Caption: the stars agree because they share the same tables.
Drawing: three fact tables plug into two long bars, dim_listing and dim_date, each with one row. Under it a small strip, "what if each star keeps its own list of homes?": two islands with two prices for the same home.
Data: 2, Lake View Studio, Hanoi, Vietnam. 2020-01-04, saturday, january. Price a night copied in january 1,500,000, copied in june 1,400,000.
Bubbles: hoa, marketing: "one home, two prices. which one is right?" an: "each was right once. share one list instead."
Source: S2, S5, S3 (standalone marts are a problem in both plans).

### 1-08-booking-44-twice
Reader gets: the normal form of the central warehouse spreads one question over four tables, so people usually ask a mart made from it; a star needs two tables, and both plans give the same answer. Inmon keeps the detail rows in the central warehouse, Kimball in the star.
Caption: what did homes in Vietnam earn? follow booking 44 in both plans.
Drawing: two stacks side by side, four tables against two, both with the rows of booking 44. The four tables lead to a box "a mart" first, because people ask the marts in
Inmon's plan. Both end in one box, 968,100,000 VND, finished stays. The countries table is drawn because the question names the country: cities holds only the code VN.
Bubbles: tuan: "i write the long one once, to make the marts." an: "i keep every booking in the short one."
Source: queries on the data; S3 (where the detail rows live).

### 1-09-the-third-plan
Reader gets: a data vault keeps keys in hubs, relations in links and history in satellites, and people still read marts on top of it.
Caption: a third plan, data vault, splits every row into three kinds of tables.
Drawing: three hubs with only a key (booking 44, guest 5, listing 2) around one link (44, 5, 2). Three satellites with the details; the one of listing 2 holds its two prices. An arrow to a mart.
Data: Jia Koh, SG. checked_out, 1,500,000. from 2019-10-09 1,500,000, from 2020-02-10 1,400,000.
Bubbles: linh: "do i have to read all that?" tuan: "no. you still read a mart, made from it."
Grey: "good when many sources keep changing and every change must stay on record".
Source: S6, S7.

### 1-10-which-one-when
Reader gets: with many sources that must agree, and time, build the central warehouse (Inmon) first; a small team that needs answers soon starts with stars (Kimball); many dbt projects take a piece of each.
Caption: which one, and when?
Drawing: three cards side by side with a small sketch of the plan, each with "take this when". A blue arrow from the team to the second one.
Cards: "the middle first", Inmon: many sources must agree on one truth, and you have time. "stars first", Kimball: the team is small and people need answers soon. "a piece of each", many dbt projects: you need answers soon, and many marts share the same clean tables. Its sketch names the two rows: clean tables, marts.
Bubbles: linh: "we are small, and i need answers soon." an: "then stars first, with one shared list of homes."
Source: S1 (smaller firms and budgets), S4 (small and large organisations), S3 (hybrid), S8 (one staging model per source table, then marts).

### 1-11-what-an-learned
Reader gets: Inmon builds one central warehouse first and marts from it, Kimball builds one star per process, and shared (conformed) dimensions keep the stars together.
1. both plans want one answer for the whole company.
2. many sources and time: the middle first. a small team in a hurry: stars first.
3. stars need shared tables. without them, they are islands.
in one breath: Inmon builds one warehouse first and makes marts from it, while Kimball builds star after star and ties them together with shared dimensions.
Bubbles: tuan: "so nobody is wrong?" an: "no. they start in different places."
