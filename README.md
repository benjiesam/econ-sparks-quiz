# Econ Sparks

Free multiple-choice practice for **Cambridge IGCSE Economics (0455) Paper 1**, sorted by the six syllabus topics. Every question shows a short explanation after you answer.

## What's on the site

- **Topic quizzes**: one for each of the six syllabus topics, in random order every time.
- **Mixed Paper 1**: 30 random questions from all topics, the same length as the real paper.
- **Filters** on the home page: all questions, original practice only, or past paper only.
- Explanations, a review list at the end, a personal best score saved in the browser, and keyboard shortcuts (A–D to answer, Enter for next).

| Topic | Syllabus area |
|---|---|
| 1 | The basic economic problem |
| 2 | The allocation of resources |
| 3 | Microeconomic decision makers |
| 4 | Government and the macroeconomy |
| 5 | Economic development |
| 6 | International trade and globalisation |

## How the files fit together

```
index.html          home page with topic cards
quiz.html           the one quiz page; ?topic=1..6 or ?topic=all
assets/style.css    all styling
assets/quiz.js      quiz engine (shuffle, scoring, explanations, results)
assets/topics.js    topic names and descriptions
data/topic-1.js     questions for topic 1 (one file per topic)
...
tools/validate.js   checks the question files for mistakes
topicN_*.html       old links, which now redirect to quiz.html
```

Each topic page used to be a separate 17 KB file with its own copy of the styling and code. Now there is one engine, and adding a question only means editing a data file.

## Adding a question

Open the right `data/topic-N.js` and add an object inside `push( ... )`:

```js
{
  "id": "t2-es-15",                     // unique: topic, source, number
  "topic": 2,
  "subtopic": "2.7 Price elasticity of demand (PED)",
  "source": "original",                 // or the paper it came from
  "text": "The question itself",
  "options": ["option A", "option B", "option C", "option D"],
  "answer": 1,                          // 0 = A, 1 = B, 2 = C, 3 = D
  "explanation": "One or two sentences on why the answer is right and the others are wrong."
}
```

An optional `"svg"` field holds a diagram wrapped in `<div class="diagram-wrap">…</div>`. Copy one of the existing diagrams as a starting point.

Then run the checker (needs Node.js):

```
node tools/validate.js
```

It catches missing fields, answers outside 0–3, duplicate ids or questions, a subtopic filed under the wrong topic, and prints how the correct answers are spread across A–D for each topic. Try to keep that spread roughly even, or students learn to guess.

## Publishing

The site is plain HTML with no build step. Turn on GitHub Pages under **Settings → Pages → Deploy from branch → main / (root)** and the site will be live at `https://benjiesam.github.io/econ-sparks-quiz/`.

## A note on past-paper questions

Cambridge past papers are copyright of Cambridge University Press & Assessment. Questions marked `source: "original"` were written for this site in the style of Paper 1. 

---
Created by Benjamin Sam.

## AI use

I used AI coding tools (Claude, by Anthropic) to write much of this site's code and question explanations, and I checked the content myself.
