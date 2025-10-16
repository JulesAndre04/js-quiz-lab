const quizData = [
  {
    question: "What does 'let' declare in JavaScript?",
    options: ["A constant value", "A changeable variable", "A function", "An array"],
    correct: 1
  },
  {
    question: "Which is the strict equality operator?",
    options: ["==", "=", "===", "!="],
    correct: 2
  },
  {
    question: "What is the purpose of a for loop?",
    options: ["To declare variables", "To repeat code a set number of times", "To handle events", "To style elements"],
    correct: 1
  },
  {
    question: "How do you select an element by ID in the DOM?",
    options: ["querySelector", "getElementById", "createElement", "appendChild"],
    correct: 1
  },
  {
    question: "What does 'const' mean in JavaScript?",
    options: ["A variable that can change", "A function", "A variable that cannot be reassigned", "A constant loop"],
    correct: 2
  },
  {
    question: "Which function is used to print output in the console?",
    options: ["print()", "log()", "console.print()", "console.log()"],
    correct: 3
  },
  {
    question: "Arrays in JavaScript are defined by which of the following statements?",
    options: ["It is an ordered list of values", 'It is an ordered list of objects', 'It is an ordered list of strings','It is an ordered list of functions'],
    correct: 0
  },
  {
    question: "Which method adds a new element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0
  },
  {
    question: "What is a callback function?",
    options: ["A function passed as an argument to another function", "A function that calls itself", "A function that returns another function", "A function that is called automatically"],
    correct: 0
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Number", "Boolean", "Character"],
    correct: 3
  },
  {
    question: "What does 'NaN' stand for?",
    options: ["Not a Number", "Null and None", "New Array Node", "Not a Name"], 
    correct: 0
  },
  { question: "Which symbol is used for comments in JavaScript?",
    options: ["// for single line, /* */ for multi-line", "# for single line, ''' ''' for multi-line", "<!-- --> for both", "/* */ for single line, // for multi-line"],
    correct: 0
  },
  { question: "What is the output of 'typeof null'?",
    options: ["null", "object", "undefined", "boolean"],
    correct: 1
  },
  { question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.convert()"],
    correct: 0
  },
  { question: "What is the purpose of the 'this' keyword in JavaScript?",
    options: ["To refer to the current object", "To create a new object", "To refer to the global object", "To refer to the parent object"],
    correct: 0
  }
];

// Shuffle questions (custom extension)
quizData.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;
let totalQuestions = quizData.length;
let selectedAnswer = -1;
let timerInterval;
let timeLeft = 30;
let highScore = localStorage.getItem('jsQuizHighScore') || 0;

function updateProgress() {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';
  document.getElementById('current-q').textContent = currentQuestion + 1;
  document.getElementById('total-q').textContent = totalQuestions;
}

function startTimer() {
  timeLeft = 30;
  document.getElementById('timer-container').style.display = 'block';
  document.getElementById('timer-text').textContent = timeLeft;
  document.getElementById('timer-fill').style.width = '100%';

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timer-text').textContent = timeLeft;
    document.getElementById('timer-fill').style.width = (timeLeft / 30 * 100) + '%';
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      nextQuestion();
    }
  }, 1000);
}

function clearTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById('question').textContent = q.question;
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  q.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.classList.add('option');
    btn.onclick = () => selectOption(i);
    optionsDiv.appendChild(btn);
  });

  document.getElementById('next-btn').style.display = 'none';
  updateProgress();
  startTimer();
}

function selectOption(index) {
  if (selectedAnswer !== -1) return;
  selectedAnswer = index;
  clearTimer();

  const options = document.querySelectorAll('.option');
  options.forEach((opt, i) => {
    opt.disabled = true;
    if (i === quizData[currentQuestion].correct) opt.classList.add('correct');
    else if (i === index) opt.classList.add('incorrect');
  });

  document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
  if (selectedAnswer === quizData[currentQuestion].correct) score++;
  currentQuestion++;
  selectedAnswer = -1;

  if (currentQuestion < totalQuestions) loadQuestion();
  else showScore();
}

function showScore() {
  clearTimer();
  document.getElementById('question-container').style.display = 'none';
  document.getElementById('score-container').style.display = 'block';
  document.getElementById('score-circle-text').textContent = score;
  document.getElementById('total-score').textContent = totalQuestions;

  const percentage = Math.round((score / totalQuestions) * 100);
  let feedback = "";
  if (percentage >= 80) feedback = "Outstanding! You're a JavaScript wizard. 🌟";
  else if (percentage >= 60) feedback = "Well done! Keep practicing those concepts. 👍";
  else feedback = "Good start—review your JS basics again. 📚";
  document.getElementById('feedback').textContent = feedback;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem('jsQuizHighScore', highScore);
  }
  document.getElementById('high-score').style.display = 'block';
  document.getElementById('high-score-val').textContent = highScore;
}

function restartQuiz() {
  quizData.sort(() => Math.random() - 0.5);
  currentQuestion = 0;
  score = 0;
  selectedAnswer = -1;
  document.getElementById('question-container').style.display = 'block';
  document.getElementById('score-container').style.display = 'none';
  loadQuestion();
}

document.addEventListener('DOMContentLoaded', loadQuestion);