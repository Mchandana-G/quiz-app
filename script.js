const questions = [
  {
    question: "What does CSS stand for?",
    options: ["Creative Style System", "Cascading Style Sheets", "Computer Styled Syntax"],
    answer: 1
  },
  {
    question: "Which HTML tag is used for JavaScript?",
    options: ["<js>", "<script>", "<javascript>"],
    answer: 1
  },
  {
    question: "What doe HTMl stand for?",
    options: ["high-text markup language", "hyper-text markup language", "hyper-text make-up language"],
    answer: 1
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Microsoft", "Google"],
    answer: 0
  }
];

let currentIndex = 0;
let score = 0;

const quizContainer = document.getElementById("quiz");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  const current = questions[currentIndex];
  quizContainer.innerHTML = `
    <div class="question">${current.question}</div>
    ${current.options.map((opt, i) => 
      `<button class="option-btn" onclick="selectOption(${i})">${opt}</button>`).join("")}
  `;
}

function selectOption(selected) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, index) => {
    if (index === questions[currentIndex].answer) {
      btn.classList.add("correct");
    } else if (index === selected) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selected === questions[currentIndex].answer) {
    score++;
  }

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  nextBtn.style.display = "none";

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizContainer.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
  `;
}

loadQuestion();
