const questions = [
    {
        question: "which of the following is largest animal",
        answers: [
            { text: "elephant", correct: false },
            { text: "bulewhale", correct: true },
            { text: "tiger", correct: false },
            { text: "dog", correct: false },
        ]
    },
    {
        question: "who is the captain of team India during cricket world cup(2011)",
        answers: [
            { text: "rohit", correct: false },
            { text: "virat", correct: false },
            { text: "hardik", correct: false },
            { text: "dhoni", correct: true },
        ]
    },
    {
        question: "Number of states in India",
        answers: [
            { text: "58", correct: false },
            { text: "69", correct: false },
            { text: "28", correct: true },
            { text: "31", correct: false },
        ]
    },
    {
        question: "Captial of karnatka",
        answers: [
            { text: "Bengaluru", correct: true },
            { text: "Mysore", correct: false },
            { text: "Mandya", correct: false },
            { text: "Hubli", correct: false },
        ]
    },
    {
        question: "who is first pm of India",
        answers: [
            { text: "rahul gandi", correct: false },
            { text: "modi", correct: false },
            { text: "Jawaharlal Nehru", correct: true },
            { text: "patil", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next Question";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        button.setAttribute("type", "button");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

// Start the quiz when page loads
startQuiz();
