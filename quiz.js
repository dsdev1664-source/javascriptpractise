
const answerLetters = document.querySelector("#answer-letters");
const ball = document.querySelector("#ball");
const clouds = document.querySelectorAll(".cloud");
const keyboard = document.querySelector("#keyboard");


const starContainer = document.querySelector("#star-container");

const sky = document.querySelector("#sky");
const hundredsSky = document.querySelector("#hundreds-sky");
const trackingBox = document.querySelector(".tracking-box");

const stars = [];

for (let i = 0; i < 150; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 90 + 5 + "%";
    star.style.top = Math.random() * 75 + "%";

    starContainer.appendChild(star);
    stars.push(star);
}

const countableScenes = [
    { answer: "few", starCount: 2 },
    { answer: "a couple of", starCount: 2 },
    { answer: "a few", starCount: 5 },
    { answer: "several", starCount: 12 },
    { answer: "various", starCount: 25 },
    { answer: "many", starCount: 60 },
    { answer: "hundreds of", starCount: 150 }
];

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

const allScenes = [
    ...probabilityScenes.map(scene => ({ ...scene, type: "probability" })),
    ...countableScenes.map(scene => ({ ...scene, type: "countable" }))
];

let selectedScene;
let typedAnswer = "";
let wrongTimer;
let loadingNext = false;


function loadScene() {
    clearTimeout(wrongTimer);

    typedAnswer = "";
    loadingNext = false;

    const randomIndex = Math.floor(Math.random() * allScenes.length);
    selectedScene = allScenes[randomIndex];

    answerLetters.innerHTML = "";

    if (selectedScene.type === "probability") {

        sky.style.display = "block";
        hundredsSky.style.display = "none";
        trackingBox.style.display = "block";

        document.querySelector("#scene").classList.remove("countable");

        ball.style.top = selectedScene.position + "px";
        ball.style.backgroundColor = selectedScene.colour;

        clouds.forEach((cloud, index) => {
            if (index < selectedScene.cloudCount) {
                cloud.style.opacity = "1";
            } else {
                cloud.style.opacity = "0";
            }
        });

    } else if (selectedScene.type === "countable") {

        sky.style.display = "none";
        hundredsSky.style.display = "block";
        trackingBox.style.display = "block";

        document.querySelector("#scene").classList.add("countable");

        stars.forEach((star, index) => {
            if (index < selectedScene.starCount) {
                star.style.opacity = "1";
            } else {
                star.style.opacity = "0";
            }
        });

    }
for (let i = 0; i < selectedScene.answer.length; i++) {

    const letter = selectedScene.answer[i];

    if (letter === " ") {
        const space = document.createElement("div");
        space.classList.add("answer-space");
        answerLetters.appendChild(space);
        continue;
    }

    const letterBox = document.createElement("div");
    letterBox.classList.add("answer-letter");

    if (i === 0) {
        letterBox.textContent = letter;
    }

    answerLetters.appendChild(letterBox);
}
}


function displayAnswer() {

    const slots = answerLetters.querySelectorAll(".answer-letter");

    for (let i = 1; i < slots.length; i++) {
        slots[i].textContent = typedAnswer[i - 1] || "";
    }
}


// Check the answer
function checkAnswer() {

    const correctAnswer = selectedScene.answer.replaceAll(" ", "");
    const answerWithoutHint = correctAnswer.slice(1);

    if (typedAnswer.length !== answerWithoutHint.length) {
        return;
    }

    if (typedAnswer === answerWithoutHint) {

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

    console.log("Key pressed:", event.key);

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
