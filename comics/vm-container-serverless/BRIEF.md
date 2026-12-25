# VM, container, serverless

Card text: A VM is a whole computer to look after, a container brings its own libraries, and serverless takes only your code. The less you look after, the less you can change.

Course: `docker`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

tuan (engineer) has a job that counts the new bookings every night. It runs on tuan's laptop, and then tuan
goes on holiday with the laptop closed. linh (founder) misses the numbers, an (analyst) looks for a better
place for the job. The comic tries three places, and page 1-10 takes one.

One picture comes back: the same job card lives in a house (VM), in a flat (container) or in a hotel room
(serverless). A broom is a chore that stays with you: five in the house, four in the flat, two in the hotel
room. Page 1-09 names each of them. The house on 1-02 shows four: the fifth, more copies on a busy day, comes
on 1-09. The shared helpers are in `kit.js`.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | three buildings, nobody | who does the chores? |
| 1-01 | a report with empty lines, a closed laptop, three people | where should the job live? |
| 1-02 | a cut through a house, tuan beside it | does a small job need a whole computer? |
| 1-03 | one big dial of 24 hours | can the job take less with it? |
| 1-04 | two buildings, one flat moves | why is that lighter? |
| 1-05 | two stairs, people on the steps | and if there are many of them? |
| 1-06 | five buildings, then four, one person | can somebody else do all of this? |
| 1-07 | three panels under each other, tuan in the first | what is the catch? |
| 1-08 | a sign with three hotel rules | so who looks after what? |
| 1-09 | a table with brooms | which one do we take? |
| 1-10 | three cards with "take this when" | |
| 1-11 | a short list | |

## Data

From `bookings.csv`, run with DuckDB on 2026-12-25:

```sql
SELECT created_at::DATE AS day, count(*) AS new_bookings, min(id), max(id)
FROM 'data/bookings.csv'
WHERE created_at::DATE BETWEEN '2020-01-13' AND '2020-01-17'
GROUP BY 1 ORDER BY 1;
```

| day | new_bookings | ids |
| --- | --- | --- |
| 2020-01-13 | 2 | 51, 52 |
| 2020-01-14 | 1 | 53 |
| 2020-01-15 | 3 | 54 to 56 |
| 2020-01-16 | 1 | 57 |
| 2020-01-17 | 2 | 58, 59 |

- The job itself, the holiday and the ten minutes are made up. The pages say "say the job needs ten minutes".
- 10 minutes of 24 hours: 1 of 144 parts, 2.5 degrees of the dial. The other time is 23 hours 50 minutes.
- About 0.4 s: a container that starts, prints one line and is gone, on our laptop, image already there. Measured
  number of `comics/BRIEF.md`: `docker run --rm --pull=never python:3.13-slim python -c "print('done')"`, the middle one of five runs. Nobody measured a VM or a function, so the pages give no time for them.
- 1-06: 5 computers with 8 containers are 40. After one breaks, 4 computers with 10 are 40. The page says "what if".

## Sources

Opened on 2026-12-25.

- S1, Docker: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ . A VM boots its
  own complete operating system with its own kernel. Containers share the kernel of the machine, so there is no
  operating system to boot. Cloud servers are usually VMs that run many containers. On a Mac, Linux containers
  run inside a small Linux VM.
- S2, Docker: https://docs.docker.com/build/building/multi-platform/ . An image is built for one kind of processor,
  unless it is built for several.
- S3, AWS: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html . A running VM is billed
  even when it is idle. A stopped one is not, but its disk is.
- S4, Kubernetes: https://kubernetes.io/docs/concepts/overview/ and
  https://kubernetes.io/docs/concepts/architecture/self-healing/ . It fits containers onto computers, restarts those
  that fail, and moves work when a computer is gone. Every VM has its own operating system, containers share one.
- S5, AWS: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html . Orchestration as a service of the
  cloud, on your own VMs or serverless, with a rule for the number of copies.
- S6, AWS: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html . Code runs after an event, without managing
  servers. The number of copies follows the traffic. State might not stay between two runs.
- S7, AWS: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html . Cold start, reuse of the
  environment, pre-warmed environments.
- S8, AWS: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html . There is a time limit per run.
  The number is not on a page, because it changes.
- S9, AWS: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html . The service patches the operating system
  and the language runtime. An OS-only runtime exists too, so 1-09 describes the usual case.
- S10, AWS: https://aws.amazon.com/lambda/pricing/ . Billed per request and duration. Pre-warmed environments
  are billed while they wait, so the page says "mostly".
- S11, Microsoft: https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility . VMs are IaaS,
  functions are listed under PaaS, SaaS is a ready-made application.
- S12, Google: https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run . A container can run serverless too.
- S13, Microsoft:
  https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree . Full control
  leads to a VM, short event-driven work to functions, orchestration to container services.
- S14, AWS: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security-shared-model.html . The service patches
  the computers under a container. The container image stays with the customer.

## Pages

### `0-01-cover`

- Reader gets: a VM is a whole computer to look after, a container shares one, and serverless takes only your code.
- One line of text: "one night job. who does the chores?"
- Drawing: house, block of flats, hotel, the same job card in each. Five, four and two brooms under them.
- Source: 1-09.

### `1-01-on-a-laptop`

- Reader gets: a job that runs on one person's laptop stops when that laptop is closed, so it needs a computer that is always there.
- Caption: "tuan's laptop counts new bookings every night. then tuan goes on holiday."
- People: linh, founder; an, analyst; tuan, engineer.
- Drawing: the report with three days filled and two empty, the closed laptop with the job card, tuan on a beach.
- Bubbles: linh "where are the last two days?" an "in a closed laptop." tuan thinks "did i leave it on?"
- Source: the query above.

### `1-02-the-vm`

- Reader gets: a virtual machine (VM) is a rented slice of a big computer that behaves like a whole one, with its own operating system. You may change everything, and you update everything.
- Caption: "first idea: rent a whole computer. it is called a virtual machine, a VM."
- People: tuan.
- Drawing: a cut through a house: the job, python and libraries, the operating system, each with brooms. It stands on
  "a big computer of a cloud company: we rent a part of it", next to two VMs of other people.
- Bubble: tuan "i can install anything. and i have to update everything."
- Text: "each broom is a chore that tuan has to do".
- Source: S1, S3, S4.

### `1-03-ten-minutes-a-day`

- Reader gets: a VM costs money while it is on, also when it waits (idle time). A job of ten minutes leaves it idle for 23 hours and 50 minutes a day.
- Caption: "say the job needs ten minutes. the VM is on all day."
- People: linh, tuan.
- Drawing: a dial of 24 hours with a slice of ten minutes at 2:00, to scale. In the middle "23 hours 50 minutes, on, and waiting: idle".
- Bubbles: linh "do we pay for the waiting too?" tuan "yes, while it is on. switching it off and on is more work for me."
- Source: S3.

### `1-04-the-container`

- Reader gets: a container is your program with its libraries, started from a package called an image. It brings no kernel, the core of the operating system: it shares the one of the computer it runs on.
- Caption: "second idea: give the job a box with all it needs. this is a container."
- People: tuan.
- Drawing: two blocks of flats, "tuan's laptop" and "a server: a computer that is always on". The same image in both, one kernel in each cellar.
- Text: "the kernel is the core of the operating system. containers on one computer share it."
- Bubble: tuan "the packed box is an image. each run of it is a container."
- Note: "laptop and server need the same kind of chip. on a mac, the kernel sits in a small VM."
- Source: S1, S2.

### `1-05-what-starts`

- Reader gets: a VM starts a whole operating system before your program (boot). A container starts on one that already runs, so there is less to start.
- Caption: "why is a container ready so fast? look at what has to start."
- People: tuan, an, on the stairs.
- Drawing: two stairs with the same four steps: kernel, system programs, python, the job. For the container the first two are
  already on. "a VM starts its operating system first: it boots."
- Number: "about 0.4 s" with "for one run: start, print one line, stop. measured on our laptop, image already there. we did not measure a VM."
- Bubbles: tuan "every step, every time." an "i start up here."
- Source: S1, the measured number.

### `1-06-who-runs-the-boxes`

- Reader gets: many containers on many computers need somebody who finds room for them and starts them again: container orchestration. Kubernetes does this, or a service of the cloud.
- Caption: "one container is easy. what if we have forty, and a computer breaks?"
- People: tuan.
- Drawing: five blocks with 8 of 10 flats full. Computer 4 breaks. Four blocks with 10 full flats.
  "dark: the 8 containers of computer 4".
- Bubble: tuan "at 3 in the morning? a program must do this."
- Text: "container orchestration: find room, start containers again.", "Kubernetes does it, or a service of the cloud."
- Source: S4, S5.

### `1-07-serverless`

- Reader gets: with serverless functions you hand over only code and its libraries. An event starts it, and between two runs there is mostly nothing to pay.
- Caption: "third idea: hand over only the code. this is serverless."
- People: tuan.
- Drawing: three panels: tuan gives a suitcase to the hotel, the clock rings and the room is lit, the room is dark
  again.
- Texts: "an event starts it", here a clock, or a new file, or a click. the empty place says "gone". "no run, no computer for us, and mostly nothing to pay."
  "there are still servers. we just do not look after them. code that runs like this is called a function."
- Source: S6, S10.

### `1-08-the-catch`

- Reader gets: a function may start slowly after a pause (cold start), it has a time limit, and you cannot count on anything it leaves behind (stateless).
- Caption: "a hotel is easy, but it has rules."
- People: linh, tuan.
- Drawing: a sign with three rules and a small drawing for each: an hourglass, a clock, a note and a database.
  - "after a pause, the start is slower": "the room must be made ready first. this is called a cold start."
  - "there is a time limit": "a job that needs longer is stopped in the middle of its work."
  - "leave nothing in the room": "it may be gone tomorrow. keep it outside, in a database: then your code is stateless."
- Bubbles: linh "is a slow start bad?" tuan "not for a night job. for a person who waits at a screen, maybe."
- Note: "limits change. look them up before you build."
- Source: S6, S7, S8.

### `1-09-who-looks-after-what`

- Reader gets: from VM to container to serverless, more chores move to the cloud. A VM is infrastructure as a service (IaaS), a function is often counted as platform as a service (PaaS).
- Caption: "count the brooms. each one is a chore that stays with you."
- People: an.
- Table: a broom is "you", the word "cloud" is the cloud.

| | VM | container | serverless |
| --- | --- | --- | --- |
| hardware | cloud | cloud | cloud |
| operating system | you | cloud | cloud |
| python | you | you | cloud |
| libraries | you | you | you |
| your code | you | you | you |
| more copies of it on a busy day | you | you (you set a rule) | cloud |
| brooms | 5 | 4 | 2 |

- Notes: "container: a cloud service runs the computers here. on a VM of your own, you keep all 5 brooms.", and the three names. PaaS says "you bring code, as in a function": S11 lists functions
  there, S13 gives them a name of their own, function as a service (FaaS).
- Bubble: an "fewer brooms. but fewer things i can change too."
- Source: S5, S6, S9, S11, S13, S14.

### `1-10-which-one-when`

- Reader gets: take a VM for software that needs a whole computer, a container for a program that must run the same in many places or for hours, and serverless for short work that an event starts.
- Caption: "take the one with the fewest chores that still fits."
- People: tuan.
- Drawing: three cards with the small buildings and "take this when". "for our night job" stands beside serverless.
  - VM: "the software needs a whole computer, or its own settings of the operating system."
  - container: "the program must run the same in many places, or runs too long for a function."
  - serverless: "the work is short, comes now and then, and an event starts it."
- Bubble: tuan "ten minutes, once a night: serverless. if it grows to hours, a container."
- Note: "you can mix them: a container can run on a VM, or serverless too."
- Source: S1, S12, S13.

### `1-11-what-an-learned`

- Reader gets: ask what you want to look after. A VM gives you the whole computer, a container the program and its libraries, serverless only the code.
- Takeaways: "from VM to serverless, each step takes chores away, and choices." "a VM costs money while it waits. serverless mostly does not." "start with the fewest chores. move when the job no longer fits."
- In one breath: "a VM is a whole computer, a container is a program with its libraries on a shared kernel, and serverless is only my code, started by an event."
- People: an.
