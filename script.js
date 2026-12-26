const input = document.getElementById("inputText");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const clearBtn = document.getElementById("clearBtn");

function updateCount() {
    const text = input.value.trim();

    const words = text === ""
        ? 0
        : text.split(/\s+/).length;

    wordCount.textContent = "Words: " + words;
    charCount.textContent =
        "Characters: " + input.value.length;
}

input.addEventListener("input", updateCount);

clearBtn.addEventListener("click", function () {
    input.value = "";
    updateCount();
});


const converterText = document.getElementById("converterText");
const upperBtn = document.getElementById("upperBtn");
const lowerBtn = document.getElementById("lowerBtn");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

upperBtn.addEventListener("click", function () {
    converterText.value = converterText.value.toUpperCase();
    copyStatus.textContent = "";
});

lowerBtn.addEventListener("click", function () {
    converterText.value = converterText.value.toLowerCase();
    copyStatus.textContent = "";
});

copyBtn.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(converterText.value);
        copyStatus.textContent = "Text copied!";
    } catch {
        copyStatus.textContent = "Copy failed. Select the text and copy it manually.";
    }
});

converterText.addEventListener("input", function () {
    copyStatus.textContent = "";
});



function calculate() {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    const operation = document.getElementById("operation").value;
    const result = document.getElementById("calcResult");

    if (first === "" || second === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    const num1 = Number(first);
    const num2 = Number(second);

    let answer;

    if (operation === "+") {
        answer = num1 + num2;
    } else if (operation === "-") {
        answer = num1 - num2;
    } else if (operation === "*") {
        answer = num1 * num2;
    } else if (operation === "/") {
        if (num2 === 0) {
            result.textContent = "Cannot divide by zero.";
            return;
        }

        answer = num1 / num2;
    }

    result.textContent = "Result: " + answer;
}


const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "Dark Mode";
    }
});

const characterText = document.getElementById("characterText");

if (characterText) {
    characterText.addEventListener("input", function () {
        const text = characterText.value;

        document.getElementById("characterTotal").textContent =
            "With spaces: " + text.length;

        document.getElementById("characterNoSpaces").textContent =
            "Without spaces: " + text.replace(/\s/g, "").length;
    });
}



function toUpperCase() {
  const text = document.getElementById("caseText");
  text.value = text.value.toUpperCase();
}

function toLowerCase() {
  const text = document.getElementById("caseText");
  text.value = text.value.toLowerCase();
}

function toTitleCase() {
  const text = document.getElementById("caseText");
  text.value = text.value.toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase());
}


















function removeExtraSpaces() {
  const input = document.getElementById("spaceText");
  const result = document.getElementById("spaceResult");

  input.value = input.value.trim().replace(/\s+/g, " ");
  result.textContent = "Success! Extra spaces removed.";
}










function generateQR() {
    const text = document.getElementById("qrText").value.trim();
    const result = document.getElementById("qrResult");
    const downloadBtn = document.getElementById("downloadQR");

    result.innerHTML = "";
    downloadBtn.hidden = true;

    if (text === "") {
        result.textContent = "Please enter text or a link.";
        return;
    }

    if (typeof QRCode === "undefined") {
        result.textContent = "QR library did not load.";
        return;
    }

    new QRCode(result, {
        text: text,
        width: 200,
        height: 200
    });

    downloadBtn.hidden = false;
    downloadBtn.style.setProperty("display", "inline-block", "important");
}




function downloadQR() {
    const canvas = document.querySelector("#qrResult canvas");

    if (!canvas) {
        return;
    }

    const link = document.createElement("a");
    link.download = "EasyTools-QR.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}




function generatePassword() {
    const length = Number(
        document.getElementById("passwordLength").value
    );

    const result = document.getElementById("passwordResult");

    if (!Number.isInteger(length) || length < 8 || length > 64) {
        result.textContent = "Enter a length between 8 and 64.";
        return;
    }

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789!@#$%^&*()";

    let password = "";

    while (password.length < length) {
        const random = crypto.getRandomValues(new Uint8Array(1))[0];
        const limit = 256 - (256 % chars.length);

        if (random < limit) {
            password += chars[random % chars.length];
        }
    }

    result.textContent = password;
}











// Tic-Tac-Toe Game

const cells = document.querySelectorAll(".cell");
const gameStatus = document.getElementById("gameStatus");
const resetGame = document.getElementById("resetGame");

let currentPlayer = "X";
let gameActive = true;

let gameState = ["", "", "", "", "", "", "", "", ""];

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

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedIndex = Array.from(cells).indexOf(clickedCell);

    if (gameState[clickedIndex] !== "" || !gameActive) {
        return;
    }

    gameState[clickedIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {
    let roundWon = false;

    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            gameState[a] !== "" &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        gameStatus.textContent = "Player " + currentPlayer + " Wins!";

        gameStatus.classList.add("winner");
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        gameStatus.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    gameStatus.textContent = "Player " + currentPlayer + "'s turn";
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];

    gameStatus.textContent = "Player X's turn";

    gameStatus.classList.remove("winner", "draw");

    cells.forEach(cell => {
        cell.textContent = "";
    });
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

resetGame.addEventListener("click", restartGame);










const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");

if (menuBtn && sideMenu) {
    menuBtn.addEventListener("click", function () {
        sideMenu.classList.toggle("open");
    });
}









