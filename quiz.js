
const answerLetters = document.querySelector("#answer-letters");
const ball = document.querySelector("#ball");
const clouds = document.querySelectorAll(".cloud");
const keyboard = document.querySelector("#keyboard");

const probabilityScenes = [
    {
        answer: "definitely",
        colour: "rgba(255, 0, 0, 0.904)",
        position: 20,
        cloudCount: 10
    },
    {
        answer: "certainly",
        colour: "orangered",
        position: 61,
        cloudCount: 9
    },
    {
        answer: "surely",
        colour: "yellow",
        position: 112,
        cloudCount: 7
    },
    {
        answer: "probably",
        colour: "yellowgreen",
        position: 162,
        cloudCount: 6
    },
    {
        answer: "maybe",
        colour: "rgb(0, 200, 255)",
        position: 223,
        cloudCount: 3
    },
 {
        answer: "perhaps",
        colour: "rgb(0, 200, 255)",
        position: 223,
        cloudCount: 3
    },

    {
        answer: "possibly",
        colour: "rgb(88, 0, 165)",
        position: 297,
        cloudCount: 1
    }
];

let selectedScene;
let typedAnswer = "";
let wrongTimer;
let loadingNext = false;


// Load a random Probability scene
function loadScene() {

    clearTimeout(wrongTimer);

    typedAnswer = "";
    loadingNext = false;

    const randomIndex = Math.floor(Math.random() * probabilityScenes.length);

    selectedScene = probabilityScenes[randomIndex];

    ball.style.top = selectedScene.position + "px";
    ball.style.backgroundColor = selectedScene.colour;

    clouds.forEach((cloud, index) => {
        if (index < selectedScene.cloudCount) {
            cloud.style.opacity = "1";
        } else {
            cloud.style.opacity = "0";
        }
    });

    answerLetters.innerHTML = "";

    for (let i = 0; i < selectedScene.answer.length; i++) {

        const letterBox = document.createElement("div");

        letterBox.classList.add("answer-letter");

        if (i === 0) {
            letterBox.textContent = selectedScene.answer[i];
        }

        answerLetters.appendChild(letterBox);
    }
}


// Display the letters typed by the student
function displayAnswer() {

    const slots = answerLetters.children;

    for (let i = 1; i < slots.length; i++) {
        slots[i].textContent = typedAnswer[i - 1] || "";
    }
}


// Check the answer
function checkAnswer() {

    if (typedAnswer.length !== selectedScene.answer.length - 1) {
        return;
    }

    if (typedAnswer === selectedScene.answer.slice(1)) {

        loadingNext = true;

        setTimeout(function() {
            loadScene();
        }, 400);

    } else {

        answerLetters.classList.add("incorrect");

        wrongTimer = setTimeout(function() {
            typedAnswer = "";
            answerLetters.classList.remove("incorrect");
            displayAnswer();
        }, 1500);
    }
}


// Handle typing
function typeLetter(letter) {

    if (loadingNext) return;

    clearTimeout(wrongTimer);
    answerLetters.classList.remove("incorrect");

    if (typedAnswer.length < selectedScene.answer.length - 1) {

        typedAnswer += letter.toLowerCase();

        displayAnswer();

        checkAnswer();
    }
}


// Handle backspace
function deleteLetter() {

    if (loadingNext) return;

    clearTimeout(wrongTimer);
    answerLetters.classList.remove("incorrect");

    typedAnswer = typedAnswer.slice(0, -1);

    displayAnswer();
}


// Physical keyboard
document.addEventListener("keydown", function(event) {

    if (/^[a-z]$/i.test(event.key)) {
        typeLetter(event.key);
    }

    if (event.key === "Backspace") {
        event.preventDefault();
        deleteLetter();
    }
});


// On-screen keyboard
keyboard.addEventListener("click", function(event) {

    if (event.target.tagName !== "BUTTON") return;

    const key = event.target.textContent.trim();

    if (key === "⌫") {
        deleteLetter();
    } else if (/^[a-z]$/i.test(key)) {
        typeLetter(key);
    }
});


// Start the quiz
loadScene();
