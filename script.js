const buttons = document.querySelectorAll(".answer");

const nextButton = document.querySelector("#next");

const question = document.querySelector("#question");

const scoreDisplay = document.querySelector("#score");

const restartButton = document.querySelector("#restart");

const result = document.querySelector("#result");

const timerDisplay = document.querySelector("#timer");

const progressBarElement = document.querySelector("#ProgressBar");

const finalScore = document.querySelector("#finalScore")

const grade = document.querySelector("#grade");

const Percentage = document.querySelector("#Percentage");

let timeLeft = 10;
let timer;
let timeout;

let score = 0;

const question1 = {
    question: "What is the capital of France?",
    answers: ["London", "Paris", "Berlin", "Madrid"],
    correct: "Paris"
};

const question2 = {
    question: "Which language is used to style a webpage?",
    answers: ["JavaScript", "Python", "CSS", "HTML"],
    correct: "CSS"
};

const question3 = {
    question: "Who is the richest person in the world?",
    answers: ["Tony Stark", "Elon Musk", "Nick furry", "Luffy"],
    correct: "Elon Musk"
};

const question4 = {
    question: "What is the building block of our body?",
    answers: ["Tissues", "Cells", "Protein", "NOTA"],
    correct: "Cells"
};

const question5 = {
    question: "Which country is known for its thousands of lakes?",
    answers: ["Finland", "New Zealand", "Australia", "USA"],
    correct: "Finland"
};

const question6 = {
    question: "Which planet is known as the Red Planet?",
    answers: ["Mercury", "Pluto", "Earth", "Mars"],
    correct: "Mars"
};

const question7 = {
    question: "Which is the largest ocean in the world?",
    answers: ["Pacific", "Atlantic", "Arctic", "Indian"],
    correct: "Pacific"
};

const questions =[question1, question2, question3, question4, question5, question6, question7];

const counter = document.querySelector("#counter");

let currentQuestionIndex = 0;

let currentQuestion = null;

const shuffledQuestions = [...questions];

function shuffleQuestions() {
    shuffledQuestions.sort(function() {
        return Math.random() - 0.5;
    });
}

function progressBar() {
    const percentage = (currentQuestionIndex + 1) / questions.length * 100
    progressBarElement.style.width = percentage + "%";
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    timerDisplay.textContent = `Time left: ${timeLeft}s`;
    
    timer = setInterval(function() {
        timeLeft--;
        timerDisplay.textContent = `Time left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            buttons.forEach(function(button) {
                button.disabled = true;
                if (button.textContent == currentQuestion.correct) {
                    button.classList.add("correct");
                } 
            });
            nextButton.disabled = true;
            result.textContent = "Time's up! ⏰";
            timeout = setTimeout(function() {
                nextQuestion();
            }, 1500);
        }
    }, 1000);

    currentQuestion = shuffledQuestions[currentQuestionIndex];

    question.textContent = currentQuestion.question;

    buttons.forEach(function(button, index) {
        button.textContent = currentQuestion.answers[index];
    });
    
    buttons.forEach(function(button) {
        button.disabled = false;
        button.classList.remove("correct", "wrong");
    });

    result.textContent = "";
    nextButton.disabled = false;
    counter.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    progressBar();
}

shuffleQuestions();
loadQuestion();

function nextQuestion() {
    clearInterval(timer);
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        question.textContent = "Quiz Finished!";
        scoreDisplay.textContent = `Final Score: ${score} / ${questions.length}`;
        counter.textContent = "Quiz Complete!";
        nextButton.disabled = true;
        buttons.forEach(function(button) {
            button.disabled = true;
        });
        finalScore.textContent = `Final score: ${score}/${questions.length}`
        const percentage = (score / questions.length) * 100;
        Percentage.textContent = `Percentage: ${percentage.toFixed(1)}%`
        if(percentage >= 80) {
            grade.textContent = "Excellent!"
        } else if (percentage >= 50) {
            grade.textContent = "Good job!"
        } else {
            grade.textContent = "Keep practicing!"
        }
    }
}

nextButton.addEventListener("click", function() {
    nextQuestion();
});

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
    clearInterval(timer);

        if (button.textContent == currentQuestion.correct) {
            score++;
            scoreDisplay.textContent = `Score : ${score}`;
            result.textContent = "Correct! 🎉";
        } else {
            button.classList.add("wrong");
            result.textContent = "Wrong! ❌";
        }

        buttons.forEach(function(button) {
            button.disabled = true;

            if (button.textContent == currentQuestion.correct) {
                button.classList.add("correct");
            }
        });
    });
});

restartButton.addEventListener("click", function() {
    clearTimeout(timeout)
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.textContent = "Score : 0";
    shuffleQuestions();
    loadQuestion();
    finalScore.textContent = "";
    grade.textContent = "";
    Percentage.textContent = "";
});