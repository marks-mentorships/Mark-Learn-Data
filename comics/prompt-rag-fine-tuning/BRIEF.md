# Prompt, RAG, fine-tuning

Card text: Give the chatbot a note, a library, or a school? Start with the prompt, look up facts with RAG, and fine-tune when the tone or the format is still wrong.

Course: `ai-agents`. Shared rules: `comics/BRIEF.md`, page rules 1 to 9 in `comics/analytics-stack/BRIEF.md`, table
rules 11 to 19 in `comics/data-modeling/BRIEF.md`.

## The answer

Start with the prompt. If the model lacks facts, let it look them up: that is RAG. If it has the facts and answers
in the wrong way, fine-tune it. And measure, or you will not know what helped.

## The picture

The chatbot is a screen with a face on a front desk. It gets a note (the prompt), a library beside the desk (RAG), or
a school with a blackboard (fine-tuning). With the note and the library only the text in front of the bot changes.
In school the bot itself changes: it wears the cap. On 1-05 two pages leave the library and land on the same note as
on 1-03, because RAG fills the prompt. `kit.js` holds the bot, the desk, the note, the library, the board and the dog.

## Story

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | three desks side by side, nobody | what does the bot need? |
| 1-01 | the front desk, a guest with a dog, linh | why did it say yes? |
| 1-02 | papers, a line, the house book behind it; bars | how do i tell it our rule? |
| 1-03 | one big note, the bot reads it | why not write the whole book into it? |
| 1-04 | a tower of 24 books next to one thin booklet | how does it read only the pages it needs? |
| 1-05 | library, note, answer, top to bottom, nobody | how does the search know which pages fit? |
| 1-06 | a map with one dot in the middle | does it always find the right page? |
| 1-07 | two pages with the same name, one answer, one list | the facts are right now. are we done? |
| 1-08 | three answers, a blackboard, one answer | can we teach it the rules in the same way? |
| 1-09 | two lanes under one calendar page | how do i decide? |
| 1-10 | three cards with plus signs | |
| 1-11 | a short list | |

## Words

- the bot: the chatbot on the desk. the model: the program inside that writes the answers. "the bot" for what the
  guest sees, "the model" for what learns.
- prompt: all the text that the model reads before it answers. Rules, pages and the question are parts of it.
- house book: the rules of all homes, one page per home. Never "listing": the comic says home.
- library: the house book on shelves, for a search.

## Data

Homes 2, 4, 6, 8 and 12 are real rows. The house rules, the chats and the change on Monday are made up, because the
CSV files hold no house rules. Pages say so in grey.

```sql
SELECT l.id, l.title, c.city_name FROM 'listings.csv' l JOIN 'cities.csv' c ON c.id = l.city_id
WHERE l.id IN (2, 4, 6, 8, 12) ORDER BY l.id;
-- 2 Lake View Studio, Hanoi | 4 Quiet Attic, Hanoi | 6 Cozy Studio, Hanoi | 8 Train Street Flat, Hanoi
-- 12 Cozy Studio, Ho Chi Minh City
SELECT title, count(*) FROM 'listings.csv' GROUP BY title HAVING count(*) > 1;   -- only Cozy Studio, 2
```

Tam Hoang (user 7) booked home 2 once, Wei Ong (user 3) booked home 4 once.

| Home | Made-up rule |
| --- | --- |
| 2 Lake View Studio, Hanoi | no pets, check-in from 14:00 |
| 4 Quiet Attic, Hanoi | pets are welcome |
| 6 Cozy Studio, Hanoi | no pets |
| 8 Train Street Flat, Hanoi | no smoking |
| 12 Cozy Studio, Ho Chi Minh City | pets are welcome |

**The searches on 1-05, 1-06 and 1-07 really ran**, on 2026-12-25, with the small open embedding model
`BAAI/bge-small-en-v1.5` (384 numbers per text). 1-05 and 1-07 searched the 11 lines of `BOOK`, not 24,000 pages. 1-06 and
1-07 name "a small search model" and "our laptop", never the model. 1-05 prints no number, so it says nothing about the run.
Another small model (`all-MiniLM-L6-v2`) gets Cozy Studio right, so 1-07 says "can bring", not "brings".

```python
from fastembed import TextEmbedding   # uv run --no-project --with fastembed --python 3.12 final.py
import numpy as np
RULES = ["pets are welcome", "no pets", "parking is behind the house", "check-in starts at 14:00",
         "please be quiet after 22:00", "smoking is not allowed", "the wifi password is on the fridge"]
BOOK = ["Lake View Studio, Hanoi: no pets", "Quiet Attic, Hanoi: pets are welcome", "Cozy Studio, Hanoi: no pets",
        "Cozy Studio, Ho Chi Minh City: pets are welcome", "Train Street Flat, Hanoi: no smoking",
        "Lake View Studio, Hanoi: check-in from 14:00", "Lake View Studio, Hanoi: the wifi password is on the fridge",
        "Quiet Attic, Hanoi: quiet hours start at 22:00", "Market Corner, Ho Chi Minh City: parking is behind the house",
        "Cozy Studio, Hanoi: check-in from 14:00", "Cozy Studio, Ho Chi Minh City: check-in from 15:00"]
model = TextEmbedding("BAAI/bge-small-en-v1.5")
def near(q, lines, n):
    v = np.array(list(model.embed([q] + lines))); v /= np.linalg.norm(v, axis=1, keepdims=True)
    print(q, v.shape[1], v[0][:4].round(3))
    for s, l in sorted(zip(v[1:] @ v[0], lines), reverse=True)[:n]: print(f"  {s:.3f} {l}")
near("can i bring my dog?", RULES, 7)
near("can i bring my dog to Lake View Studio, or to another home in Hanoi?", BOOK, 3)
near("can i bring my dog to Cozy Studio in Hanoi?", BOOK, 3)
near("can i smoke in Train Street Flat?", BOOK, 1)
near("when can i check in at Lake View Studio?", BOOK, 1)
```

| Question | Nearest lines (1 would be the same text) |
| --- | --- |
| can i bring my dog? | pets are welcome 0.73, no pets 0.62, parking 0.54, check-in 0.52 (0.515), quiet 0.51, smoking 0.50, wifi 0.45. First numbers of the question: -0.002, -0.116, 0.045 |
| ... to Lake View Studio, or to another home in Hanoi? | Quiet Attic pets 0.755, Lake View Studio no pets 0.754, Lake View Studio check-in 0.746. A near tie: 1-05 prints no scores |
| ... to Cozy Studio in Hanoi? | home 12 pets are welcome 0.84, home 4 pets are welcome 0.79, home 6 no pets 0.78 |
| can i smoke in Train Street Flat? | home 8 no smoking 0.75 |
| when can i check in at Lake View Studio? | home 2 check-in 0.84 |

**24 and 24,000 (1-04).** One page per home, so 24 pages or 24,000 pages. Anthropic counts about 500 pages for
200,000 tokens, so 24,000 pages are about 9.6 million tokens, and most of its models read at most 1 million. No limit is
printed. The tower has 24 books of 1,000 pages.

## Sources

All opened on 2026-12-25.

- [O] [OpenAI on accuracy](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy): start with the prompt;
  missing facts need context, wrong format or tone needs a change of the model; the methods stack; keep a set of 20+
  questions with answers; not a fixed order; models can miss things in very long prompts; start with 50+ examples.
- [W] [AWS on RAG and fine-tuning](https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html):
  RAG takes in new documents in a few minutes and names its source; fine-tuning takes hours to days, names no source,
  and can make up more; both can be combined.
- [A] [Anthropic on retrieval](https://www.anthropic.com/news/contextual-retrieval): a small knowledge base goes into the
  prompt whole; the steps of RAG; a search by words is better for exact names and codes, so use both.
- [E] [Embeddings](https://developers.openai.com/api/docs/guides/embeddings): a list of numbers, a small distance means
  related texts.
- [H] [Fewer made-up answers](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations):
  let the model say that it does not know, and let it name its sources.
- [G] [Glossary](https://platform.claude.com/docs/en/about-claude/glossary): a model learns to write the next word from a
  large pile of text; fine-tuning is more training on own examples, for a task or a style.
- [C] [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows): a model reads a limited
  amount of text, and more text can make the answers worse.
- [K] [Fine-tuning or retrieval?](https://arxiv.org/abs/2312.05934) and [new knowledge](https://arxiv.org/abs/2405.05904):
  models are slow to learn new facts from fine-tuning, and looking them up works better.
- [R] [The RAG paper](https://arxiv.org/abs/2005.11401): the name.

## Pages

### 0-01-cover
- Reader gets: a chatbot can get a note (the prompt), a library (RAG) or a school (fine-tuning), and each one fixes something else.
- Text: "Prompt, RAG, fine-tuning", "a note, a library, or a school?"
- People: nobody.
- Drawing: three bots on three desks. A note above the first, shelves above the second, a blackboard above the third,
  and the third bot wears a cap.

### 1-01-of-course-you-can
- Reader gets: a chatbot that nobody told the house rules still answers, and it sounds sure: a hallucination.
- Caption: what if a guest asks our new chatbot about a dog?
- People: tam, guest, with a dog; the bot on the front desk; linh, founder, holding the house rule "no pets".
- Bubbles: tam "can i bring my dog to Lake View Studio?" bot "yes, of course! dogs are welcome." linh "who told it that?"
- Grey: "we rent out homes. a made-up chat, a made-up house rule", "a made-up answer that sounds sure: a hallucination".
- Source: [H].

### 1-02-why-it-guessed
- Reader gets: a language model learned from texts up to some day, your house rules were not in them, and it writes a likely answer anyway.
- Caption: it learned from many texts. our house book was not one of them.
- People: an, analyst, beside the bars.
- Drawing: five papers and an arrow into the bot, a dashed line "its lessons end here", the house book ("the rules of all our homes") behind the line.
  Below, three likely answers as bars, labelled "how likely".
- Bubble: an "no rule, so it writes what sounds likely."
- Black, next to the line: "its lessons end here". Grey: "the model: the program that writes the answers", "a drawing, not
  real counts".
- Sources: [O] (not in its training set, out of date, or private), [G].

### 1-03-prompt
- Reader gets: the prompt is all the text that the model reads before it answers, so a rule you write into it works at once, without training.
- Caption: an writes the rule into the prompt. it works on the next question.
- People: an.
- Drawing: a big note with three lines for the bot, then the question of tam. An arrow to the bot, and its new answer.
- Bubbles: bot "sorry, no pets at Lake View Studio." an "the model is the same. it only reads more."
- Grey: "prompt: all the text the model reads before it answers", "a made-up chat".
- Sources: [O], [H] for "not in here? say that you do not know."

### 1-04-the-whole-book
- Reader gets: a small house book fits into the prompt whole, a very big one does not fit into the context window, and every question would carry all of it again.
- Caption: 24 homes: the whole house book fits. 24,000 homes: it does not.
- People: tuan, engineer, beside the tower.
- Drawing: two dashed boxes of the same size. One thin booklet with 24 pages lies in the left one. A tower of 24 books
  with 1,000 pages each stands in the right one and goes far over it.
- Bubble: tuan "every question would carry the whole book again." Not "pays for" or "reads": prompt caching ([A]) makes
  the repeated part cheaper.
- Text: "a made-up house book, one page per home". Grey: "the box: the context window, what one prompt can hold. a
  drawing, not a real limit".
- Sources: [A], [C], the count above.

### 1-05-rag
- Reader gets: RAG (retrieval-augmented generation) searches first and puts only the pages it needs into the prompt, then the model answers.
- Caption: so search first, then ask. this is RAG.
- People: nobody. The bot at the end.
- Drawing: the question, the library with two gaps, two pages on the note, the answer. Three numbers: 1 retrieval, find
  the pages it needs. 2 augmented, add them to the prompt. 3 generation, write the answer.
- Answer: "not there. but Quiet Attic takes pets."
- Grey: "retrieval-augmented generation", "our library, made up: 24,000 pages, one per home".
- Sources: [A], [O], [R], the run above.

### 1-06-how-it-finds
- Reader gets: embeddings turn each text into numbers, and near numbers mean a near topic, so a semantic search for "dog" finds "pets".
- Caption: the guest says "dog". the book says "pets". how does the search find it?
- People: tuan and an.
- Drawing: the question in the middle, seven lines of the house book around it. The distance is 1 minus the measured
  number, in one scale. The number stands at each line. Below the middle: "compare two lists, get
  one number. a higher number is nearer. 1 is the same text."
- Bubbles: tuan "no rule here says dog." an "near means same topic, not yes."
- Grey: "embedding: a text turned into a list of numbers", "made-up rules, a small search model, on our laptop".
- Sources: [E], the run above.

### 1-07-the-wrong-page
- Reader gets: a search can bring the wrong page, and then the answer is wrong and sounds right, so show the source and test the search first.
- Caption: two homes have the same name. the search can bring the wrong one.
- People: wei, guest; an.
- Drawing: the question of wei, the two pages of Cozy Studio with their numbers 0.84 and 0.78, the answer with its source. Below, the list
  of an, "3 of an’s 20 questions, asked after every change": question, page we need, page it found.
- Bubbles: wei "but i asked about Hanoi!" an "the bot read the wrong page. so i fix the search first." No fix is named: with the word Hanoi alone,
  home 4 (0.79) comes before home 6 (0.78), and a mix with a search by words brings the check-in line of home 6 first.
- Grey: "made-up rules, one small search model, on our laptop".
- Sources: the run above, [O] (test and tune the retrieval), [W], [H] (name the source).

### 1-08-fine-tuning
- Reader gets: fine-tuning trains the model more, on many good examples, and changes its habits: tone, format, or one special task.
- Caption: right facts, but every answer sounds different. so the model goes to school: fine-tuning.
- People: hoa, marketing, at the board.
- Drawing: three answers with the same fact in three manners. The blackboard with three examples "... and many more", the bot with the cap. The
  prompt with "no pets" still lies next to it: the fact comes from the prompt, only the manner from school. One answer in
  the house style.
- Bubble: hoa "three examples in the prompt helped, but not always."
- Grey: "made up: one fact, three tones", "fine-tuning: more training, on your own examples. now the model itself changes."
  The second line answers an on 1-03: "the model is the same."
- Sources: [O], [G].

### 1-09-not-for-facts
- Reader gets: when a rule changes, RAG needs one changed page, but a fine-tuned model must train again, so fine-tuning is a bad place for facts.
- Caption: so can school teach it the rules too? what if a rule changes on monday?
- People: linh, under the lanes.
- Drawing: a calendar page, next to it "no pets" struck out and "small dogs are fine". Left lane: the library, one new page
  goes in, "often minutes".
  Right lane: new examples, train again, test again, "often hours, or days".
- Bubble: linh "our rules change often. so they stay in the library."
- Grey: "it learns new facts slowly and cannot show the source".
- Sources: [W], [K].

### 1-10-which-one-when
- Reader gets: start with the prompt, add RAG when facts are missing, fine-tune when the behaviour is wrong; the three add up.
- Caption: look at the wrong answers first. then add what is missing.
- People: an.
- Drawing: three cards with a plus between them. Prompt: all facts fit into one prompt. RAG: one prompt cannot hold
  all facts, and a question needs only a few. Not "they change often": a short prompt is quick to change too. Fine-tuning: the facts are right, the tone or the format is not.
- Bubble: an "i ask the same 20 questions after every change. so i know what helped."
- Sources: [O], [W].

### 1-11-what-an-learned
- Reader gets: start with the prompt, use RAG for missing facts and fine-tuning for the wrong manner, and measure after every change.
- People: an. Three takeaways and "in one breath:". It says "has the facts", not "knows them": the facts come from the
  prompt or the library, not from the model.
