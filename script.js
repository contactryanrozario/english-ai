let difficulty = "easy";
let timeLeft = 15;
let timer;
let score = 0;
let current = 0;

const questions = {
  easy: [
    { q: "She ___ to school.", A: "go", B: "goes", c: "B", hint: "He/she rule" }
  ],
  medium: [
    { q: "The work ___ by him.", A: "did", B: "was done", c: "B", hint: "Passive voice" }
  ],
  hard: [
    { q: "He said, “I am late.”", A: "He said he was late.", B: "He said he is late.", c: "A", hint: "Indirect speech tense change" }
  ]
};

function setDifficulty(d) {
  difficulty = d;
  resetGame();
}

function resetGame() {
  current = 0;
  score = 0;
  document.getElementById("score").innerText = score;
  loadQuestion();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = difficulty === "easy" ? 15 : difficulty === "medium" ? 10 : 7;
  document.getElementById("timer").innerText = "⏱️ Time: " + timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "⏱️ Time: " + timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      next();
    }
  }, 1000);
}

function loadQuestion() {
  startTimer();
  let q = questions[difficulty][current];
  document.getElementById("question").innerText = q.q;
  document.getElementById("A").innerText = "A) " + q.A;
  document.getElementById("B").innerText = "B) " + q.B;
}

function answer(choice) {
  clearInterval(timer);
  if (choice === questions[difficulty][current].c) {
    score += 10;
    document.getElementById("result").innerText = "✅ Correct!";
  } else {
    document.getElementById("result").innerText = "❌ Wrong!";
  }
  document.getElementById("score").innerText = score;
  next();
}

function next() {
  current++;
  if (current < questions[difficulty].length) {
    loadQuestion();
  } else {
    document.getElementById("writing").classList.remove("hidden");
    showBadge();
  }
}

function askAI() {
  document.getElementById("result").innerText =
    "🤖 AI Hint: " + questions[difficulty][current].hint;
}

function showBadge() {
  let badge = score >= 20 ? "🏆 Grammar Champion!" :
              score >= 10 ? "🥈 Grammar Star!" :
              "🎯 Keep Practicing!";
  document.getElementById("badge").innerText = badge;
}

function checkWriting() {
  let text = document.getElementById("writingInput").value;
  document.getElementById("writingFeedback").innerText =
    text.length > 50 ? "✅ Good writing! Clear ideas." : "✍️ Write a little more.";
}

function toggleMode() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

resetGame();
