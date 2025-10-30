const questions = [
  {
    type: "single",
    question: "Which HTML tag is used to define JavaScript?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: ["<script>"],
  },
  {
    type: "multi",
    question: "Which of the following are JavaScript frameworks?",
    options: ["React", "Django", "Vue", "Flask"],
    answer: ["React", "Vue"],
  },
  {
    type: "fill",
    question: "Fill in the blank: CSS stands for ________ Style Sheets.",
    answer: ["cascading"],
  },
  {
    type: "single",
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Marketing Language",
      "Hyper Text Markup Language",
      "High Text Machine Language",
    ],
    answer: ["Hyper Text Markup Language"],
  },
  {
    type: "multi",
    question: "Which of these are valid data types in JavaScript?",
    options: ["String", "Number", "List", "Boolean"],
    answer: ["String", "Number", "Boolean"],
  },
];

let currentQuestion = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionContainer = document.getElementById("question-container");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");
const questionNumber = document.getElementById("question-number");

document.getElementById("start-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  updateProgress();
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];
  questionContainer.innerHTML = `<h2>${q.question}</h2>`;
  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  nextBtn.classList.add("hidden");

  if (q.type === "single") {
    q.options.forEach((opt) => {
      const label = document.createElement("label");
      label.classList.add("option");
      label.innerHTML = `<input type="radio" name="answer" value="${opt}"> ${opt}`;
      questionContainer.appendChild(label);
    });
  } else if (q.type === "multi") {
    q.options.forEach((opt) => {
      const label = document.createElement("label");
      label.classList.add("option");
      label.innerHTML = `<input type="checkbox" name="answer" value="${opt}"> ${opt}`;
      questionContainer.appendChild(label);
    });
  } else if (q.type === "fill") {
    questionContainer.innerHTML += `<input type="text" id="fill-answer" placeholder="Type your answer here...">`;
  }

  const btn = document.createElement("button");
  btn.textContent = "Submit ✅";
  btn.onclick = checkAnswer;
  questionContainer.appendChild(btn);
}

function checkAnswer() {
  const q = questions[currentQuestion];
  let userAnswer = [];

  if (q.type === "single") {
    const selected = document.querySelector("input[name='answer']:checked");
    if (selected) userAnswer = [selected.value];
  } else if (q.type === "multi") {
    const selected = document.querySelectorAll("input[name='answer']:checked");
    userAnswer = Array.from(selected).map((s) => s.value);
  } else if (q.type === "fill") {
    const input = document.getElementById("fill-answer").value.trim().toLowerCase();
    if (input) userAnswer = [input];
  }

  if (userAnswer.length === 0) {
    alert("⚠️ Please select or enter an answer!");
    return;
  }

  const correct = arraysEqual(
    userAnswer.map((a) => a.toLowerCase()).sort(),
    q.answer.map((a) => a.toLowerCase()).sort()
  );

  if (correct) {
    score++;
    questionContainer.innerHTML += `<p class="correct">✅ Correct!</p>`;
  } else {
    questionContainer.innerHTML += `<p class="incorrect">❌ Correct answer: ${q.answer.join(", ")}</p>`;
  }

  nextBtn.classList.remove("hidden");
  updateProgress();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function updateProgress() {
  const progress = ((currentQuestion) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  scoreDisplay.textContent = `${score}/${questions.length}`;

  const percent = (score / questions.length) * 100;
  if (percent === 100) feedback.textContent = "🌟 Perfect! You nailed it!";
  else if (percent >= 60) feedback.textContent = "👍 Great job! Keep it up!";
  else feedback.textContent = "💪 Keep practicing — you’ll get there!";
  progressBar.style.width = "100%";
}

function restartQuiz() {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  progressBar.style.width = "0%";
}

function arraysEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
