# Hash, mask, encrypt

Card text: Mask to show a part, hash with a secret to match, encrypt to get the value back. Treat a hashed phone number as personal data.

Course: `snowflake`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

What if the phone numbers of the guests come into the warehouse? Three people want something from them.
quang (host) must call tam. hoa (marketing) counts guests. an (analyst) wants to match a call list that knows
only phone numbers. Each page hides the number in one way and finds the weak side of it, and the next page
starts there. Page 1-10 gives every wish its own answer, and hoa's wish needs no phone number at all.

One picture comes back: a card with the made-up number `0123 456 789`. It gets a strip of tape (mask), goes
through a grinder (hash), into a box with a lock (encrypt), or is swapped for a ticket with a random text (token). The
helpers for these are in `kit.js` of this folder; all names start with `hm`.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | one card, three disguises | which one? |
| 1-01 | three lanes, one wish each | who needs the real number? |
| 1-02 | one big card with tape | many numbers end in 789, so how does an match? |
| 1-03 | two cards through one grinder | is there really no way back? |
| 1-04 | one long list of tries | how do we stop the guessing? |
| 1-05 | the grinder with a secret, in front of the warehouse | what if somebody needs the real number? |
| 1-06 | a round trip: card, box, card, under one key | the disk is encrypted already, is that not enough? |
| 1-07 | disk, network, query, and three people who look | is a hashed number anonymous, then? |
| 1-08 | a person in the middle of a web of rows | tam wants to be forgotten. how? |
| 1-09 | tables with tokens, one list in a safe | which one, when? |
| 1-10 | five boxes | |
| 1-11 | a short list | |

## Data

`users.csv` has no phone numbers, so the comic starts with "what if". The only full number is `0123 456 789`, a
made-up one, and every page that shows it says so. Never invent a second number: it could belong to somebody.
Other guests get a scribble. The tries on 1-04 count up from `0120000000`. The call list (`calls`) is made up too.

tam is user 7, Tam Hoang, 7 bookings and 2 tickets. Checked with DuckDB on 2026-12-25, in a copy of
`learn_data_modeling`:

```sql
SELECT b.id, b.state, b.check_in, b.nights, l.title, c.city_name
FROM 'data/bookings.csv' b
JOIN 'data/listings.csv' l ON l.id = b.listing_id
JOIN 'data/cities.csv' c ON c.id = l.city_id
WHERE b.user_id = 7 ORDER BY b.id;
SELECT id, listing_id, opened_at, topic FROM 'data/tickets.csv' WHERE user_id = 7;
-- guests with a booking, per country: VN 50, SG 14, KR 7, AU 4, FR 3
SELECT u.country_code, count(DISTINCT u.id)
FROM 'data/bookings.csv' b JOIN 'data/users.csv' u ON u.id = b.user_id GROUP BY 1;
-- the hosts of home 14: Quang Bui, Nga Ho, Duc Mai
SELECT h.host_name FROM 'data/listing_hosts.csv' x JOIN 'data/hosts.csv' h ON h.id = x.host_id WHERE x.listing_id = 14;
```

| booking | state | check_in | nights | home | city |
| --- | --- | --- | --- | --- | --- |
| 3 | checked_out | 2019-11-20 | 3 | Lake View Studio | Hanoi |
| 76 | checked_out | 2020-02-03 | 2 | Market Corner | Ho Chi Minh City |
| 113 | checked_out | 2020-03-13 | 2 | Balcony Room | Ho Chi Minh City |
| 191 | checked_out | 2020-03-26 | 3 | Beach Cabin | Da Nang |
| 214 | checked_out | 2020-04-19 | 4 | Garden House | Da Lat |
| 237 | checked_out | 2020-05-04 | 2 | Sunrise Suite | Da Nang |
| 377 | confirmed | 2020-07-19 | 1 | Sunrise Suite | Da Nang |

Tickets of tam: 31 (check-in, 2020-03-23) and 36 (refund, 2020-03-29).

### The texts on the pages

The machine takes the number without spaces, `0123456789`. With spaces it gives another text (`32ce7d3e`), so
the grinder on 1-03 says "take out the spaces" first. A SHA-256 text is 64 characters; the pages show the first 8.

```python
import hashlib, hmac
n = b'0123456789'
hashlib.sha256(n).hexdigest()[:8]                              # 84d89877
hmac.new(b'a made-up secret', n, 'sha256').hexdigest()[:8]        # 0259d17b
hmac.new(b'another made-up secret', n, 'sha256').hexdigest()[:8]  # b30e0311
for t in ('0120000000', '0120000001', '0120000002', '0123456787', '0123456788'):
    print(t, hashlib.sha256(t.encode()).hexdigest()[:8])   # 18ae347e 79088461 fe0a0537 30cc18a0 f76ecd51
# the guess: which try finds each text?
for target in ('84d89877', '0259d17b'):
    print(target, [i + 1 for i in range(10_000_000)
                   if hashlib.sha256(b'012%07d' % i).hexdigest().startswith(target)])
    # 84d89877 [3456790], and the full text of the HMAC is found 0 times
```

Times are from `comics/BRIEF.md`: about 1.5 s until the number is found, 4.3 s for all 10 million, one core.

Encrypted (1-06), Node, AES-256-GCM. The nonce is a value that must be new for every encryption:

```js
import { createCipheriv, createHash } from 'crypto';
const key = createHash('sha256').update('a made-up key').digest();
for (const nonce of ['000000000000000000000001', '000000000000000000000002']) {
  const c = createCipheriv('aes-256-gcm', key, Buffer.from(nonce, 'hex'));
  console.log(Buffer.concat([c.update('0123456789'), c.final()]).toString('hex').slice(0, 8)); // e66c4e68, d2ed9322
}
```

The token `tk_7qm2x9` (1-09) is made up. It is random: nothing calculates it from the number.

## Sources

Opened on 2026-12-25.

- S1, GDPR recital 26: https://gdpr-info.eu/recitals/no-26/ . Personal data after pseudonymisation, which could be
  attributed to a person with additional information, still counts as information on an identifiable person.
  Anonymous information is not covered.
- S2, GDPR article 4: https://gdpr-info.eu/art-4-gdpr/ . Point 1: personal data is any information about
  a person who can be identified. Point 5: pseudonymisation, and the additional information is kept separately.
- S3, GDPR article 17: https://gdpr-info.eu/art-17-gdpr/ . The right to erasure, and its exceptions.
- S4, EDPS and AEPD on hashing:
  https://www.edps.europa.eu/sites/default/files/publication/19-10-30_aepd-edps_paper_hash_final_en.pdf . Hashing is a
  pseudonymisation technique. Hashed phone numbers can be found again, because there are few of them. A secret
  key makes this much harder for somebody without the key.
- S5, Python: https://docs.python.org/3/library/hmac.html . HMAC is keyed hashing, the key is secret.
- S6, NIST: https://csrc.nist.gov/glossary/term/cryptographic_hash_function . One-way: it is not feasible to find an input
  for a given output.
- S7, Snowflake: https://docs.snowflake.com/en/user-guide/security-column-ddm-intro . A masking policy is applied when the query
  runs. People see the plain, a partially masked or a fully masked value.
- S8, OWASP: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html . Keep the keys in another
  place than the encrypted data.
- S9, cryptography.io: https://cryptography.io/en/latest/hazmat/primitives/aead/ . Never use a nonce twice with one key. So the
  same value usually gives another text each time.
- S10, BigQuery: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aead_encryption_functions . The exception:
  deterministic encryption gives the same text for the same value. That is why the pages say "usually".
- S11, Snowflake: https://docs.snowflake.com/en/user-guide/security-encryption-end-to-end . Data is encrypted at rest and in
  transit, and decrypted when a query works on it.
- S12, Snowflake: https://docs.snowflake.com/en/user-guide/security-column-ext-token-intro . A token replaces the value, stays the
  same across tables, so a join works. The original comes only from the tokenization system.
- S13, a law firm on the EU court case C-413/23 P (2025):
  https://www.hunton.com/privacy-and-cybersecurity-law-blog/eu-court-of-justice-clarifies-definition-of-personal-data-in-the-context-of-pseudonymization .
  For a receiver who has no way to find the person, the data may not be personal. So 1-08 speaks only
  about a team that can find the guest again.
- S14, NIST: https://csrc.nist.gov/projects/hash-functions . SHA-256 is part of the published standard FIPS 180-4, so anybody
  can run it.

No tool for cracking is named: the comic teaches how to protect data.

## Pages

### `0-01-cover`

- Reader gets: one phone number in three disguises. A mask covers a part, a hash turns it into another text, and encryption locks it in a box that a key opens.
- One line of text: "one made-up phone number, three disguises."
- Drawing: the card on top, three arrows: into a grinder with `84d89877` under it, to a card with tape and 789, into a box with a lock and a key. One person who does not know which.
- Source: S4, S7, S8.

### `1-01-who-needs-it`

- Reader gets: a phone number is personal data. Before you load it, ask what each person needs: the real number to call, a count of the guests, or a match between two lists.
- Caption: "what if we load the phone numbers of our guests into our database? three people ask."
- People: quang, host; hoa, marketing; an, analyst.
- Drawing: the card of tam on top. Under it: "personal data: it leads to one person. not everybody should see it." Three lanes: a phone that calls, a report with a question mark, the call list and users with the same number and a blue line between them.
- Bubbles: quang "tam comes on 19 july. i must call." hoa "how many guests booked with us?" an "which callers are our guests?"
- Data: booking 377, home 14, host Quang Bui. The call list is made up.
- Source: S2, point 1.

### `1-02-mask`

- Reader gets: a mask covers a part of the value when somebody reads it. The table keeps the full number, and a rule (a masking policy) decides who sees how much.
- Caption: "first idea: a mask. most people see only a part of the number."
- People: bao, sales; an.
- Drawing: a cylinder with the full number, the rule "who is asking?", then the full card for a few people and the card with tape for everyone else. This is not the pair of tables of the Snowflake comic.
- Bubbles: bao "i ask a caller for the last three digits. i do not need the rest." an "many numbers end in 789. i cannot match on that."
- bao asks for the digits and never reads them out: the caller has to prove who they are.
- Source: S7.

### `1-03-hash`

- Reader gets: a hash function such as SHA-256 is one-way. The same number always gives the same hash, so two tables still match, and the machine does not run backwards.
- Caption: "second idea: a hash. a machine turns the number into a text."
- People: an.
- Drawing: the card from the call list and the card from users go into one grinder: 1. take out the spaces, 2. SHA-256, "a public recipe: anybody can run it". That is why the guess on 1-04 works. Two equal hashes come out. The way back is crossed out.
- The page names the output "a hash". Later pages say "hash", because "text" next to a phone number sounds like a message.
- Bubble: an "same number in, same hash out. tam is a match, and i never see the number."
- Source: S6, S14, the commands above.

### `1-04-guess-it`

- Reader gets: there are only so many phone numbers. A brute-force guess hashes one after the other and compares: the 10 million numbers that start with 012 take a laptop 4.3 seconds.
- Caption: "but what if these hashes leak? somebody can try every phone number."
- People: tuan, engineer.
- Drawing: the leaked hash, a screen with the tries 1, 2, 3, 3,456,789 and 3,456,790, and a line from 0 to 4.3 s with a mark at 1.5 s.
- Bubble: tuan "one laptop, a few seconds. a plain hash does not really hide a phone number."
- Source: S4, `comics/BRIEF.md`, the commands above.

### `1-05-add-a-secret`

- Reader gets: a keyed hash (HMAC) mixes a secret into the machine. Without the secret nobody can repeat it. Use one secret for all tables, or they no longer match, and keep it outside the warehouse.
- Caption: "so tuan puts a secret into the machine. now a guess needs the secret too."
- People: tuan.
- The secret is a row of dots, never a key: a key opens a box (1-06), and no secret opens a hash.
- "the warehouse" is explained here, where the word first shows: "our report database".
- Drawing: a secret in a safe place outside the warehouse goes into the grinder (HMAC). users and the call list hold the same hash and match. Two boxes: 10 million guesses without the secret find 0, and one secret per table gives two hashes that do not match.
- Bubble: tuan "i keep the secret outside the warehouse. whoever finds it can guess again."
- Source: S4, S5, S8, `comics/BRIEF.md`, the commands above.

### `1-06-encrypt`

- Reader gets: encryption, for example with AES, works in both directions: whoever has the key gets the number back. The same number usually gives another result each time, so you cannot match on it.
- Caption: "quang must call tam, and a hash gives no number back. encryption does, with a key."
- People: an, quang.
- Drawing: one key above the round trip card, locked box, card. Below: the same number locked twice gives two results.
- Bubbles: quang "good. now i can call tam." an "so where is the key, and who may use it?"
- Source: S8, S9, S10, the Node command above.

### `1-07-locked-disk`

- Reader gets: encryption at rest protects the disk, and encryption in transit protects the network. Neither hides the number from a person who may run the query.
- Caption: "our warehouse is encrypted already, the disk and the network. are we done?"
- People: somebody who steals the disk, somebody who listens to the network, hoa.
- Drawing: a cylinder with a lock, the network as a line with a lock, a query without one. Under each: what a person sees there. Disk and network are unreadable, only the query shows the number. The reason stands beside hoa: "the warehouse unlocks the data for everybody who may run the query."
- Bubble: hoa "i still see every number."
- Source: S11.

### `1-08-still-a-person`

- Reader gets: a hashed number is pseudonymised, not anonymous. We can still link it to one guest, so for us it stays personal data in EU law (GDPR). A count that leads back to nobody is anonymous.
- Caption: "the number is gone. is the table anonymous? look at what still hangs on the hash."
- People: tam, in the middle of the drawing. No bubbles.
- Drawing: tam holds the hash `0259d17b`. Lines go to bookings 3, 191, 214 and 377 (4 of the 7, the page says so) and to tickets 31 and 36. Below: pseudonymised (the guest got another name, but we can find them again), and anonymous with the count of 50 guests from Vietnam.
- "For us" is on purpose: we have the secret and the other columns. See S13.
- Source: S1, S2, S4, S13, the queries above.

### `1-09-token`

- Reader gets: tokenization swaps the number for a random token, and one list in a safe place knows which number it stands for. Delete one row there, and no table leads to the number any more.
- Caption: "one more way: a token, a random stand-in. only a safe knows which number it means."
- People: tuan, tam.
- Drawing: users and the call list hold the same token. A safe holds the list of tokens and numbers, and the row of tam is struck out. The name of tam is still in users.
- Bubbles: tam "please delete my phone number." tuan "i delete one row. now no token leads to your number. your name and email are another job."
- Source: S3, S12.

### `1-10-which-one-when`

- Reader gets: mask to show a part, hash with a secret to match, encrypt a value that you send or store and only the key holder may read, use a token to keep the real value in one place. And if no question needs the value, do not load it.
- Caption: "so ask first: what must people do with the number? that decides."
- Drawing: five boxes, nobody. On the right of each box: the wish it answers.
- mask: people work with the table, and most of them need only a part (bao). hash with a secret: you only ask if it is the same one, nobody needs the number back (an). encrypt: you must send or store the number, and only the key holder may read it (quang). token: many tables need a stand-in, but the number may live in one safe only (tam). do not load it: no question needs the number, a user id is enough to count (hoa).
- Source: S4 to S12.

### `1-11-what-an-learned`

- Reader gets: a mask only covers the number, a plain hash of a phone number can be guessed, and encryption is as safe as its key. Treat a hashed phone number as personal data.
- People: an.
- Three lines: "a mask covers the number. the table still has it." "a plain hash of a phone number can be guessed. put a secret into it." "whoever has the key has the number. so guard the key."
- In one breath: "mask to show a part, hash with a secret to match, encrypt to get the value back, and treat a hashed phone number as personal data."
