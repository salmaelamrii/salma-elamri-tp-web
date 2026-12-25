const WINNING_SCORE = 5;
const choices = ["pierre", "feuille", "ciseaux"];
const beats = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

const choiceButtons = document.querySelectorAll("[data-choice]");
const playerScoreText = document.querySelector("#player-score");
const computerScoreText = document.querySelector("#computer-score");
const result = document.querySelector("#result");
const historyList = document.querySelector("#history");
const resetButton = document.querySelector("#reset");

let playerScore = 0;
let computerScore = 0;

function getRoundResult(player, computer) {
    if (player === computer) {
        return "Égalité";
    }
    if (beats[player] === computer) {
        playerScore++;
        return "Gagné";
    }
    computerScore++;
    return "Perdu";
}

function updateScores() {
    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
}

function showResult(message) {
    result.textContent = message;
    result.classList.remove("animate");
    void result.offsetWidth;
    result.classList.add("animate");
}

function setButtonsDisabled(isDisabled) {
    choiceButtons.forEach((button) => {
        button.disabled = isDisabled;
    });
}

function playRound(player) {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    const outcome = getRoundResult(player, computer);
    const summary = `${outcome} : ${player} contre ${computer}`;

    updateScores();
    showResult(summary);

    const item = document.createElement("li");
    item.textContent = summary;
    historyList.prepend(item);

    if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
        const winner = playerScore === WINNING_SCORE ? "Vous avez gagné" : "L'ordinateur a gagné";
        showResult(`${summary}. ${winner} la partie !`);
        setButtonsDisabled(true);
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    updateScores();
    historyList.replaceChildren();
    setButtonsDisabled(false);
    showResult("Faites votre choix.");
}

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);
