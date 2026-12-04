# Lab 4: JavaScript Console Quiz Game

**Course:** CSE103 | **Student:** Piyush Bindal

## Description
A quiz game that runs entirely in the browser console, with no HTML or DOM code.
It asks 6 questions stored in the `quizQuestions` array using a `for` loop and
`prompt()`. Each answer is cleaned with `toLowerCase()` and `trim()` and checked
with `if/else`. `alert()` gives instant feedback, and the final score is shown at the end.

## Concepts used
Arrays of objects, `for` loop, functions (`runQuiz`, `getScoreMessage`), conditionals,
`prompt()` / `alert()`, string methods, and a score counter.

## Extra features (improvements)
- 6 questions (minimum required is 5)
- Hint shown with the correct answer after a wrong answer
- Score-based message at the end
- High score saved with `localStorage`
- Restart option and Cancel handling

## How to run
1. Open any browser (Chrome, Edge or Firefox) and press `F12` to open DevTools.
2. Go to the **Console** tab. If the browser asks, type `allow pasting` first.
3. Paste the full contents of `quiz.js` and press `Enter`.
4. Answer each prompt. Feedback appears after every question and the final score at the end.

## Sample output
```
Question 1 of 6: What does HTML stand for?
> Correct!
...
Quiz finished! Your score: 5 out of 6
```

## Files
- `quiz.js`: the quiz code
- `README.md`: this file
