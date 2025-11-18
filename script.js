const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers-container");
const quizContainer = document.getElementById("quiz-container");
const startContainer = document.getElementById("start-container");
const resultContainer = document.getElementById("result-container");
const scoreDisplay = document.getElementById("score");
const tabButtons = document.querySelectorAll(".tab-btn");

let esporteSelecionado = "futebol";
let perguntas = [];
let currentQuestionIndex = 0;
let score = 0;

// Trocar abas
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    esporteSelecionado = btn.dataset.esporte;
  });
});

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
  score = 0;
  currentQuestionIndex = 0;

  if (esporteSelecionado === "futebol") perguntas = [...perguntasFutebol];
  else if (esporteSelecionado === "volei") perguntas = [...perguntasVolei];
  else if (esporteSelecionado === "basquete") perguntas = [...perguntasBasquete];
  else if (esporteSelecionado === "handebol") perguntas = [...perguntasHandebol];

  perguntas.sort(() => Math.random() - 0.5);
  showQuestion();
}

function showQuestion() {
  resetState();
  const perguntaAtual = perguntas[currentQuestionIndex];
  questionContainer.textContent = perguntaAtual.pergunta;

  perguntaAtual.respostas.forEach((resposta, index) => {
    const button = document.createElement("button");
    button.textContent = resposta;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(index));
    answersContainer.appendChild(button);
  });
}

function resetState() {
  nextBtn.classList.add("hidden");
  answersContainer.innerHTML = "";
}

function selectAnswer(index) {
  const perguntaAtual = perguntas[currentQuestionIndex];
  const buttons = answersContainer.querySelectorAll("button");
  buttons.forEach((btn, i) => {
    if (i === perguntaAtual.correta) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
    btn.disabled = true;
  });
  if (index === perguntaAtual.correta) score++;
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < perguntas.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreDisplay.textContent = `Você acertou ${score} de ${perguntas.length} perguntas de ${esporteSelecionado}! 🏅`;
}

function restartQuiz() {
  resultContainer.classList.add("hidden");
  startContainer.classList.remove("hidden");
}
