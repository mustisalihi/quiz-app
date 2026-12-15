# Quiz App

A timed multiple-choice quiz that runs in the browser, written in plain HTML, CSS and JavaScript.

## Features
- 10 questions from different subjects: film, football, tennis, science and programming
- 10 seconds per question, with a countdown and a progress line
- The correct or wrong answer is marked as soon as you choose, and the right answer is shown when time runs out
- Score screen at the end, with replay and quit

## Run it
Open `index.html` in a browser. No build step or server is needed.

## Add or change questions
Edit the `questions` list in `question.js`. Each question has a text, three options and the key of the right one:

```js
new Question("What does HTML stand for?",
  { a: "HyperText Markup Language", b: "High Tech Modern Language", c: "Home Tool Markup Language" }, "a")
```

## Files
- `question.js`: the `Question` class and the question list
- `quiz.js`: the `Quiz` class (current question and score)
- `ui.js`: the `UI` class that draws questions, options and the score
- `script.js`: the quiz flow (start, next, timer, answers, replay)
