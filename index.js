// ROCK PAPER SCISSORS

// array of strings for choices player makes
const choices = ["rock", "paper", "scissors"];

// emoji for each choice so the arena can show them
const icons = { rock: "👊", paper: "✋", scissors: "✌️" };

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const playerIcon = document.getElementById("playerIcon");
const computerIcon = document.getElementById("computerIcon");
const resultDisplay = document.getElementById("resultDisplay");
const roundHint = document.getElementById("roundHint");
const roundLog = document.getElementById("roundLog");

// score display functionality
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
const tieScoreDisplay = document.getElementById("tieScoreDisplay");
const roundDisplay = document.getElementById("roundDisplay");
const streakDisplay = document.getElementById("streakDisplay");
const hiScoreDisplay = document.getElementById("hiScoreDisplay");

let playerScore = 0;
let computerScore = 0;
let tieScore = 0;
let round = 0;
let streak = 0;

// hi-score = best win streak, saved in the browser
let hiScore = Number(localStorage.getItem("rpsHiScore")) || 0;

// the arcade shows numbers with two digits: 5 -> "05"
function twoDigits(number) {
    return String(number).padStart(2, "0");
}

hiScoreDisplay.textContent = twoDigits(hiScore);

// function that accepts argument (player choice)
function playGame(playerChoice) {
    // declare computer choice within func to be updated every time new game is played
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE";
    }
    else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    round++;

    // update the on-screen text and icons
    playerIcon.textContent = icons[playerChoice];
    computerIcon.textContent = icons[computerChoice];
    playerDisplay.textContent = playerChoice.toUpperCase();
    computerDisplay.textContent = computerChoice.toUpperCase();
    resultDisplay.textContent = result;
    roundHint.textContent = `ROUND ${twoDigits(round)}`;

    // reset colour back to original after every game
    resultDisplay.classList.remove("greenText", "redText", "yellowText");

    // class used to colour this round's line in the log
    let logClass = "yellowText";

    switch (result) {
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            logClass = "greenText";
            playerScore++;
            streak++;
            break;
        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            logClass = "redText";
            computerScore++;
            streak = 0;
            break;
        default:
            resultDisplay.classList.add("yellowText");
            tieScore++;
            streak = 0;
    }

    // new best streak? save it
    if (streak > hiScore) {
        hiScore = streak;
        localStorage.setItem("rpsHiScore", hiScore);
    }

    playerScoreDisplay.textContent = twoDigits(playerScore);
    computerScoreDisplay.textContent = twoDigits(computerScore);
    tieScoreDisplay.textContent = twoDigits(tieScore);
    roundDisplay.textContent = twoDigits(round);
    streakDisplay.textContent = twoDigits(streak);
    hiScoreDisplay.textContent = twoDigits(hiScore);

    addToLog(playerChoice, computerChoice, result, logClass);
}

// adds one line at the top of the round log
function addToLog(playerChoice, computerChoice, result, logClass) {
    // remove the "no rounds yet" message on the first round
    const emptyMessage = roundLog.querySelector(".emptyLog");
    if (emptyMessage) {
        emptyMessage.remove();
    }

    const item = document.createElement("li");
    item.className = logClass;
    item.textContent = `#${twoDigits(round)} ${playerChoice} vs ${computerChoice} - ${result}`;

    // newest round shows first
    roundLog.prepend(item);
}

// puts everything back to the start (hi-score stays)
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    tieScore = 0;
    round = 0;
    streak = 0;

    playerScoreDisplay.textContent = "00";
    computerScoreDisplay.textContent = "00";
    tieScoreDisplay.textContent = "00";
    roundDisplay.textContent = "00";
    streakDisplay.textContent = "00";

    playerIcon.textContent = "?";
    computerIcon.textContent = "🤖";
    playerDisplay.textContent = "READY?";
    computerDisplay.textContent = "WAITING";
    resultDisplay.textContent = "PRESS START";
    resultDisplay.classList.remove("greenText", "redText", "yellowText");
    roundHint.textContent = "PICK YOUR WEAPON";

    roundLog.innerHTML = '<li class="emptyLog">NO ROUNDS YET...</li>';
}

// keyboard shortcuts: R, P, S
document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();

    if (key === "r") playGame("rock");
    if (key === "p") playGame("paper");
    if (key === "s") playGame("scissors");
});