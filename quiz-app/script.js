
const questions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which language is used to style web pages?",
        options: ["CSS", "SQL", "Python", "PHP"],
        answer: 0
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "string", "let", "define"],
        answer: 2
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: 1
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<href>", "<a>", "<url>"],
        answer: 2
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementByClass()",
            "queryAll()",
            "selectId()"
        ],
        answer: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "//", "##", "**"],
        answer: 1
    },
    {
        question: "Which method adds an item to the end of an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: 2
    },
    {
        question: "Which HTML element is used for the largest heading?",
        options: ["<h6>", "<head>", "<heading>", "<h1>"],
        answer: 3
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const timerElement = document.getElementById("timer");

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeLeft = 30;
let timerInterval;

function startQuiz() {
    currentQuestion = 0;
    userAnswers = Array(questions.length).fill(null);

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);
    timeLeft = 30;
    timerElement.textContent = timeLeft;

    const current = questions[currentQuestion];

    document.getElementById("question-count").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score").textContent =
        `Answered: ${userAnswers.filter(a => a !== null).length}`;

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = current.question;
    optionsElement.innerHTML = "";

    current.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option";
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            userAnswers[currentQuestion] = index;
            showQuestion();
        });

        optionsElement.appendChild(button);
    });

    document.getElementById("prev-btn").disabled = currentQuestion === 0;

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next →";

    startTimer();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    clearInterval(timerInterval);

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function showResults() {
    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    let score = 0;

    questions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });

    const percentage = Math.round((score / questions.length) * 100);

    document.getElementById("final-score").textContent =
        `${score}/${questions.length}`;

    document.getElementById("percentage").textContent =
        `${percentage}% Score`;

    let message = "Keep Practicing!";

    if (percentage >= 80) {
        message = "Excellent Work! 🌟";
    } else if (percentage >= 50) {
        message = "Good Job! 👍";
    }

    document.getElementById("result-message").textContent = message;
}

function restartQuiz() {
    clearInterval(timerInterval);
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("prev-btn").addEventListener("click", previousQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);
