
const answerLetters = document.querySelector("#answer-letters");
const ball = document.querySelector("#ball");
const clouds = document.querySelectorAll(".cloud");
const keyboard = document.querySelector("#keyboard");


const starContainer = document.querySelector("#star-container");

const sky = document.querySelector("#sky");
const hundredsSky = document.querySelector("#hundreds-sky");
const trackingBox = document.querySelector(".tracking-box");

const stars = [];

const noneOfSky = document.querySelector("#noneof-sky");
const penguinContainer = document.querySelector("#penguin-container");
const firstPenguin = document.querySelector(".penguin");

let sceneTimer;

for (let i = 0; i < 150; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 90 + 5 + "%";
    star.style.top = Math.random() * 75 + "%";

    starContainer.appendChild(star);
    stars.push(star);
}

// Create 15 penguins
for (let i = 1; i < 15; i++) {
    const penguin = firstPenguin.cloneNode(true);
    penguinContainer.appendChild(penguin);
}

const penguins = document.querySelectorAll(".penguin");

// Shuffle the penguins
const shuffledPenguins = [...penguins].sort(() => Math.random() - 0.5);

const countableScenes = [
    { answer: "few", colour: "rgb(88, 0, 165)", position: 297, starCount: 2 },
    { answer: "a couple of", colour: "rgb(71, 157, 255)", position: 240, starCount: 2 },
    { answer: "a few", colour: "dodgerblue", position: 223, starCount: 5 },
    { answer: "several", colour: "yellowgreen", position: 185, starCount: 12 },
    { answer: "various", colour: "yellow", position: 145, starCount: 25 },
    { answer: "many", colour: "orangered", position: 31, starCount: 60 },
    { answer: "hundreds of", colour: "rgba(255, 0, 0, 0.904)", position: 20, starCount: 150 }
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

const noneOfScenes = [
    { answer: "none of", penguinCount: 0, position: 297, colour: "rgb(88, 0, 165)" },
    { answer: "some", penguinCount: 4, position: 223, colour: "dodgerblue" },
    { answer: "a lot of", penguinCount: 9, position: 162, colour: "yellowgreen" },
    { answer: "most of", penguinCount: 12, position: 112, colour: "yellow" },
    { answer: "all", penguinCount: 15, position: 20, colour: "rgba(255, 0, 0, 0.904)" }
];

const allScenes = [
    ...probabilityScenes.map(scene => ({ ...scene, type: "probability" })),
    ...countableScenes.map(scene => ({ ...scene, type: "countable" })),
    ...noneOfScenes.map(scene => ({ ...scene, type: "noneof" }))
];

let selectedScene;
let typedAnswer = "";
let wrongTimer;
let loadingNext = false;

let nextSceneTimer;

function dressPenguins(number) {

    shuffledPenguins.forEach((penguin, index) => {

        if (index < number) {
            penguin.classList.add("dressed");
        } else {
            penguin.classList.remove("dressed");
        }

    });

}


function loadScene() {
    clearTimeout(sceneTimer);
    clearTimeout(wrongTimer);
    clearTimeout(nextSceneTimer);
    

    answerLetters.classList.remove("incorrect");
    keyboard.classList.remove("incorrect");

    typedAnswer = "";
    loadingNext = false;

    const randomIndex = Math.floor(Math.random() * allScenes.length);
    selectedScene = allScenes[randomIndex];

    sceneTimer = setTimeout(function() {

    keyboard.classList.add("incorrect");
    answerLetters.classList.add("incorrect");

    loadingNext = true;

    nextSceneTimer = setTimeout(function() {
        loadScene();
    }, 400);

}, 10000);

    noneOfSky.style.display = "none";

    answerLetters.innerHTML = "";

    if (selectedScene.type === "probability") {

        sky.style.display = "block";
        hundredsSky.style.display = "none";
        trackingBox.style.display = "block";

        document.querySelector("#scene").classList.remove("countable", "noneof");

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

        ball.style.top = selectedScene.position + "px";
        ball.style.backgroundColor = selectedScene.colour;

        dressPenguins(selectedScene.penguinCount);

        

        document.querySelector("#scene").classList.add("countable");
        document.querySelector("#scene").classList.remove("noneof");

        stars.forEach((star, index) => {
            if (index < selectedScene.starCount) {
                star.style.opacity = "1";
            } else {
                star.style.opacity = "0";
            }
        });

        

    }

    else if (selectedScene.type === "noneof") {

    sky.style.display = "none";
    hundredsSky.style.display = "none";
    noneOfSky.style.display = "block";

    trackingBox.style.display = "block";

    document.querySelector("#scene").classList.remove("countable");
    document.querySelector("#scene").classList.remove("countable");
document.querySelector("#scene").classList.add("noneof");

    ball.style.top = selectedScene.position + "px";
    ball.style.backgroundColor = selectedScene.colour;

    dressPenguins(selectedScene.penguinCount);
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



function checkAnswer() {

    const correctAnswer = selectedScene.answer.replaceAll(" ", "");
    const answerWithoutHint = correctAnswer.slice(1);

    if (typedAnswer.length !== answerWithoutHint.length) {
        return;
    }

    if (typedAnswer === answerWithoutHint) {

        clearTimeout(sceneTimer);
        clearTimeout(wrongTimer);

        loadingNext = true;

        setTimeout(function() {
            loadScene();
        }, 400);

    } else {

        clearTimeout(sceneTimer);
        clearTimeout(wrongTimer);

        wrongTimer = setTimeout(function() {

            answerLetters.classList.add("incorrect");
            keyboard.classList.add("incorrect");

            loadingNext = true;

            nextSceneTimer = setTimeout(function() {
                loadScene();
            }, 400);

        }, 1500);
    }
}

function typeLetter(letter) {

    if (loadingNext) return;

    const correctAnswer = selectedScene.answer.replaceAll(" ", "");

    if (typedAnswer.length < correctAnswer.length - 1) {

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
    keyboard.classList.remove("incorrect");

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
