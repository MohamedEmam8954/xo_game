
const cells = document.querySelectorAll(".cell");
const gameStatus = document.querySelector("#game-status");
const restartButton = document.querySelector("#restart-btn");
const resetScoresButton = document.querySelector("#reset-scores-btn");

let currentPlayer = "X";
let gameActive = true;

let gameBoard = ["", "", "", "", "", "", "", "", ""];

const xScoreDisplay = document.querySelector("#x-score");
const oScoreDisplay = document.querySelector("#o-score");
const drawScoreDisplay = document.querySelector("#draw-score");

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (gameBoard[index] !== "" || !gameActive) {
            return;
        }

        gameBoard[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();

        if (gameActive) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            gameStatus.textContent = `Player ${currentPlayer}'s turn`;
        }
    });
});

function checkWinner() {
    let winner = false;

    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[a] === gameBoard[c]
        ) {
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            winner = true;
            break;
        }
    }

    if (winner) {
        gameStatus.textContent = `Player ${currentPlayer} Wins!`;
        gameStatus.classList.add("winner-message");

        if (currentPlayer === "X") {
            xScore++;
            xScoreDisplay.textContent = xScore;
        } else {
            oScore++;
            oScoreDisplay.textContent = oScore;
        }

        gameActive = false;
        return;
    }

    if (!gameBoard.includes("")) {
        gameStatus.textContent = "It's a Draw!";
        gameStatus.classList.add("draw-message");

        drawScore++;
        drawScoreDisplay.textContent = drawScore;

        gameActive = false;
    }
}

restartButton.addEventListener("click", restartGame);
resetScoresButton.addEventListener("click", resetScores);

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameBoard = ["", "", "", "", "", "", "", "", ""];

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.classList.remove("winner");
    });

    gameStatus.textContent = "Player X's turn";
    gameStatus.classList.remove("winner-message");
    gameStatus.classList.remove("draw-message");
}

function resetScores() {
    xScore = 0;
    oScore = 0;
    drawScore = 0;

    xScoreDisplay.textContent = 0;
    oScoreDisplay.textContent = 0;
    drawScoreDisplay.textContent = 0;
}
