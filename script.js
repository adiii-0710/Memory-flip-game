const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const gameBoard = document.querySelector(".game-board");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const finalScore = document.getElementById("final-score");

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const gameOverScreen = document.getElementById("game-over-screen");

let score = 0;
let timer;
let timeLeft = 60;
let firstCard, secondCard;
let lockBoard = false;

const emojis = ["🍎","🍌","🍇","🍉","🍓","🍍","🥝","🍒"];
let cards = [...emojis, ...emojis];

function shuffle(array) {
    return array.sort(() => 0.5 - Math.random());
}

function createBoard() {
    gameBoard.innerHTML = "";
    shuffle(cards).forEach(emoji => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-face card-front">${emoji}</div>
            <div class="card-face card-back"></div>
        `;

        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === firstCard) return;

    this.classList.add("flip");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}

function checkMatch() {
    let isMatch = firstCard.innerText === secondCard.innerText;

    if (isMatch) {
        score++;
        scoreDisplay.textContent = score;
        resetCards();
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");
            resetCards();
        }, 1000);
    }
}

function resetCards() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function startGame() {
    score = 0;
    timeLeft = 60;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    startScreen.classList.remove("active");
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    gameScreen.classList.add("active");

    createBoard();

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameScreen.classList.add("hidden");
    gameOverScreen.classList.remove("hidden");
    gameOverScreen.classList.add("active");
    finalScore.textContent = score;
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", () => location.reload());
