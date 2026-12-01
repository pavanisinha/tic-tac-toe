
const board = ["1", "2", "3", "4", "X", "6", "7", "8", "9"];

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const restartButton = document.getElementById("restart");

let gameOver = false;

// Display the board
function displayBoard() {
    boardElement.innerHTML = "";

    board.forEach((value, index) => {
        const cell = document.createElement("button");

        cell.className = "cell";
        cell.textContent = value === "1" || value === "2" ||
            value === "3" || value === "4" ||
            value === "6" || value === "7" ||
            value === "8" || value === "9" ? "" : value;

        cell.disabled = gameOver || value === "X" || value === "O";
        cell.addEventListener("click", () => enterMove(index));

        boardElement.appendChild(cell);
    });
}

// Check for a winner
function victoryFor(sign) {
    const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    return wins.some(line =>
        line.every(index => board[index] === sign)
    );
}

// Human move
function enterMove(index) {
    if (gameOver || board[index] === "X" || board[index] === "O") {
        return;
    }

    board[index] = "O";

    if (victoryFor("O")) {
        endGame("You won!");
        return;
    }

    if (makeListOfFreeFields().length === 0) {
        endGame("It's a tie!");
        return;
    }

    displayBoard();
    statusElement.textContent = "Computer is thinking...";

    setTimeout(drawMove, 500);
}

// Find free cells
function makeListOfFreeFields() {
    return board
        .map((value, index) =>
            value !== "X" && value !== "O" ? index : null
        )
        .filter(index => index !== null);
}

// Computer move
function drawMove() {
    const free = makeListOfFreeFields();

    if (free.length === 0 || gameOver) {
        return;
    }

    const randomIndex = Math.floor(Math.random() * free.length);
    const cellIndex = free[randomIndex];

    board[cellIndex] = "X";

    if (victoryFor("X")) {
        endGame("Computer won!");
        return;
    }

    if (makeListOfFreeFields().length === 0) {
        endGame("It's a tie!");
        return;
    }

    statusElement.textContent = "Your turn (O)";
    displayBoard();
}

// End the game
function endGame(message) {
    gameOver = true;
    statusElement.textContent = message;
    displayBoard();
}

// Restart
function restartGame() {
    for (let i = 0; i < 9; i++) {
        board[i] = String(i + 1);
    }

    board[4] = "X";
    gameOver = false;

    statusElement.textContent = "Your turn (O)";
    displayBoard();
}

restartButton.addEventListener("click", restartGame);

displayBoard();
