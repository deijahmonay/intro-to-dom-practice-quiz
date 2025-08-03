const questions = [
      {
    question: "What is the correct syntax to declare a variable?",
    answers: [
      { text: "let myVariable;", correct: true },
      { text: "let = myVariable;", correct: false },
      { text: "let myVariable,", correct: false },
      { text: "myVariable let;", correct: false }
    ]
  },
    {
    question: "Which array method adds an element to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false }
    ]
  },
    {
    question: "How do you write a conditional statement in JavaScript?",
    answers: [
      { text: "if (condition) {}", correct: true },
      { text: "if condition {}", correct: false },
      { text: "if condition then {}", correct: false },
      { text: "if {condition}", correct: false }
    ]
  },
    {
    question: "Which loop will execute at least once even if the condition is false?",
    answers: [
      { text: "for loop", correct: false },
      { text: "while loop", correct: false },
      { text: "do...while loop", correct: true },
      { text: "foreach loop", correct: false }
    ]
  },
  {
    question: "How do you create an array in JavaScript?",
    answers: [
      { text: "var arr = [];", correct: true },
      { text: "var arr = {};", correct: false },
      { text: "var arr = ();", correct: false },
      { text: "var arr = <>;", correct: false }
    ]
  },
];


const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const nextBtn = document.getElementById("nextBtn");

let currentQuestionIndex = 0;
let score = 0;


function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.innerText = "Next Question";
  showQuestion();
}

function showQuestion() {
  clearAnswers();

  let currentQuestion = questions[currentQuestionIndex];
  questionText.innerText = currentQuestion.question;

  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.innerText = "Show Results";
  } else {
    nextBtn.innerText = "Next Question";
  }

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", handleAnswerClick);
    answerButtons.appendChild(button);
  });
}

function clearAnswers() {
  nextBtn.disabled = true;
  answerButtons.innerHTML = "";
}

function handleAnswerClick(event) {
  const selected = event.target;
  const currentAnswers = questions[currentQuestionIndex].answers;
  const correctAnswer = currentAnswers.find(answer => answer.correct).text;
  const isCorrect = selected.innerText === correctAnswer;

  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;

    if (button.innerText === correctAnswer) {
      button.style.backgroundColor = "#087e39ff"; 
      button.style.color = "white";
    } else if (button === selected && !isCorrect) {
      button.style.backgroundColor = "#bc2210ff"; 
      button.style.color = "white";
    } else {
      button.style.opacity = "0.6"; 
    }
  });

  if (isCorrect) {
    score++;
  }

  nextBtn.disabled = false;
}

function handleNextClick() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  clearAnswers();
  questionText.innerText = `Your Score: ${score} out of ${questions.length}`;
  nextBtn.innerText = "Restart Quiz";
  nextBtn.disabled = false; 
  nextBtn.onclick = startQuiz;
}

nextBtn.addEventListener("click", handleNextClick);

startQuiz();