/*
 * Lab 4: Console Quiz Game
 * Paste this whole file into the browser console and press Enter.
 * Uses: arrays, for loop, functions, prompt(), alert(), toLowerCase(), trim().
 */

// 1. Quiz questions array: each item has a question, an answer and a hint
const quizQuestions = [
  { question: "What does HTML stand for?",
    answer: "hypertext markup language",
    hint: "It starts with 'Hyper'." },
  { question: "Which language is used to style web pages?",
    answer: "css",
    hint: "Three letters, and the first one stands for 'Cascading'." },
  { question: "Which keyword declares a variable that cannot be reassigned in JavaScript?",
    answer: "const",
    hint: "It is short for 'constant'." },
  { question: "Which method adds an item to the end of an array?",
    answer: "push",
    hint: "It is the opposite of 'pop'." },
  { question: "What does the Git command 'git init' create?",
    answer: "repository",
    hint: "It is a place where your project history is stored." },
  { question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//",
    hint: "Two slashes." }
];

// Returns a message based on how well the user did
function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) {
    return "Perfect score! Excellent work!";
  } else if (percent >= 60) {
    return "Good job! Keep practising.";
  } else {
    return "Keep learning, you will do better next time!";
  }
}

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score starts at zero
  let score = 0;

  // 4. Loop through each question
  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // 5. Ask the question; prompt() returns null if the user presses Cancel
    const response = prompt("Question " + (i + 1) + " of " + quizQuestions.length +
                            ":\n" + current.question);

    if (response === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize the input
    const userAnswer = response.toLowerCase().trim();

    // 7 & 8. Check the answer and give immediate feedback
    if (userAnswer === current.answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + current.answer +
            "\nHint: " + current.hint);
    }
  }

  // 9. Show the final score
  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length +
        "\n" + getScoreMessage(score, quizQuestions.length));
  console.log("Final score: " + score + "/" + quizQuestions.length);

  // Save the high score in the browser (local storage)
  try {
    const best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      localStorage.setItem("quizHighScore", score);
      console.log("New high score: " + score);
    } else {
      console.log("High score: " + best);
    }
  } catch (e) {
    console.log("Local storage is not available.");
  }

  // Restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// Start the quiz
runQuiz();
