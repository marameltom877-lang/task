const userScoreSpan = document.getElementById("user-score");
const compScoreSpan = document.getElementById("comp-score");
const resultText = document.getElementById("message");
const coinText = document.getElementById("coin-result");

let userScore = 0;
let compScore = 0;


const headsBtn = document.getElementById("heads");
const tailsBtn = document.getElementById("tails");

headsBtn.onclick = function() {
    playGame("heads");
};

tailsBtn.onclick = function() {
    playGame("tails");
};

function playGame(userSelection) {
    let randomNumber = Math.random();
    let computerSelection;

    if (randomNumber < 0.5) {
        computerSelection = "heads";
        coinText.innerText = "الملك ";
    } else {
        computerSelection = "tails";
        coinText.innerText = "الكتابة ";
    }

    if (userSelection === computerSelection) {
        userScore = userScore + 1;
        userScoreSpan.innerText = userScore;
        resultText.innerText = "صح! إنت كسبت نقطة ";
    } else {
        compScore = compScore + 1;
        compScoreSpan.innerText = compScore;
        resultText.innerText = "للاسف غلط! الكمبيوتر كسب ";
    }
}