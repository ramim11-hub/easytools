// Word Counter
const input = document.getElementById("inputText");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const clearBtn = document.getElementById("clearBtn");

function updateCount() {
    if (!input || !wordCount || !charCount) return;

    const text = input.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;

    wordCount.textContent = "Words: " + words;
    charCount.textContent = "Characters: " + input.value.length;
}

if (input) {
    input.addEventListener("input", updateCount);
}

if (clearBtn && input) {
    clearBtn.addEventListener("click", function () {
        input.value = "";
        updateCount();
    });
}


// Text Converter
const converterText = document.getElementById("converterText");
const upperBtn = document.getElementById("upperBtn");
const lowerBtn = document.getElementById("lowerBtn");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

if (upperBtn && converterText) {
    upperBtn.addEventListener("click", function () {
        converterText.value = converterText.value.toUpperCase();
        if (copyStatus) copyStatus.textContent = "";
    });
}

if (lowerBtn && converterText) {
    lowerBtn.addEventListener("click", function () {
        converterText.value = converterText.value.toLowerCase();
        if (copyStatus) copyStatus.textContent = "";
    });
}

if (copyBtn && converterText) {
    copyBtn.addEventListener("click", async function () {
        try {
            await navigator.clipboard.writeText(converterText.value);
            if (copyStatus) copyStatus.textContent = "Text copied!";
        } catch {
            if (copyStatus) {
                copyStatus.textContent = "Copy failed. Copy manually.";
            }
        }
    });
}

if (converterText && copyStatus) {
    converterText.addEventListener("input", function () {
        copyStatus.textContent = "";
    });
}


// Calculator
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
    } else {
        result.textContent = "Select an operation.";
        return;
    }

    result.textContent = "Result: " + answer;
}


// Dark Mode
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

if (themeToggle) {
    themeToggle.textContent =
        savedTheme === "dark" ? "Light Mode" : "Dark Mode";

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        themeToggle.textContent =
            isDark ? "Light Mode" : "Dark Mode";
    });
}


// Character Counter
const characterText = document.getElementById("characterText");

if (characterText) {
    characterText.addEventListener("input", function () {
        const text = characterText.value;
        const total = document.getElementById("characterTotal");
        const noSpaces = document.getElementById("characterNoSpaces");

        if (total) {
            total.textContent = "With spaces: " + text.length;
        }

        if (noSpaces) {
            noSpaces.textContent =
                "Without spaces: " + text.replace(/\s/g, "").length;
        }
    });
}


// Case Converter
function toUpperCase() {
    const text = document.getElementById("caseText");
    if (text) text.value = text.value.toUpperCase();
}

function toLowerCase() {
    const text = document.getElementById("caseText");
    if (text) text.value = text.value.toLowerCase();
}

function toTitleCase() {
    const text = document.getElementById("caseText");

    if (text) {
        text.value = text.value.toLowerCase()
            .replace(/\b\w/g, char => char.toUpperCase());
    }
}


// Remove Extra Spaces
function removeExtraSpaces() {
    const input = document.getElementById("spaceText");
    const result = document.getElementById("spaceResult");

    if (!input || !result) return;

    input.value = input.value.trim().replace(/\s+/g, " ");
    result.textContent = "Success! Extra spaces removed.";
}


// QR Code Generator
function generateQR() {
    const qrText = document.getElementById("qrText");
    const result = document.getElementById("qrResult");
    const downloadBtn = document.getElementById("downloadQR");

    if (!qrText || !result || !downloadBtn) return;

    const text = qrText.value.trim();

    result.innerHTML = "";
    downloadBtn.hidden = true;
    downloadBtn.style.setProperty("display", "none", "important");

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

    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "EasyTools-QR.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}


// Password Generator
function generatePassword() {
    const lengthInput = document.getElementById("passwordLength");
    const result = document.getElementById("passwordResult");

    if (!lengthInput || !result) return;

    const length = Number(lengthInput.value);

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


function updateTurnText() {
    const bn = localStorage.getItem("language") === "bn";

    gameStatus.textContent = bn
        ? `খেলোয়াড় ${currentPlayer}-এর পালা`
        : `Player ${currentPlayer}'s turn`;
}




function handleCellClick(event) {
    const clickedCell = event.currentTarget;
    const clickedIndex = Array.from(cells).indexOf(clickedCell);

    if (gameState[clickedIndex] !== "" || !gameActive) return;

    gameState[clickedIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            gameState[a] !== "" &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {
             gameStatus.textContent = localStorage.getItem("language") === "bn"
    ? `খেলোয়াড় ${currentPlayer} জিতেছে!`
    : `Player ${currentPlayer} Wins!`;
            gameStatus.classList.add("winner");
            gameActive = false;
            return;
        }
    }

    if (!gameState.includes("")) {
        gameStatus.textContent = localStorage.getItem("language") === "bn"
    ? "খেলা ড্র হয়েছে!"
    : "It's a Draw!";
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

if (gameStatus && resetGame) {
    cells.forEach(cell => {
        cell.addEventListener("click", handleCellClick);
    });

    resetGame.addEventListener("click", restartGame);
}


// Hamburger Menu
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");

if (menuBtn && sideMenu) {
    menuBtn.addEventListener("click", function () {
        sideMenu.classList.toggle("open");
    });
}










const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {
    languageSelect.value = localStorage.getItem("language") || "en";

    languageSelect.addEventListener("change", function () {
        localStorage.setItem("language", languageSelect.value);
    });
}












function updateSettingsLanguage() {
    const lang = localStorage.getItem("language") || "en";

const wordCounterTitle = document.getElementById("wordCounterTitle");

if (wordCounterTitle) {
    wordCounterTitle.textContent = lang === "bn" ? "শব্দ গণনা" : "Word Counter";
}

    

    const settingsTitle = document.getElementById("settingsTitle");
    const themesTitle = document.getElementById("themesTitle");
    const languageTitle = document.getElementById("languageTitle");

    if (settingsTitle) {
        settingsTitle.textContent = lang === "bn" ? "সেটিংস" : "Settings";
    }

    if (themesTitle) {
        themesTitle.textContent = lang === "bn" ? "থিম" : "Themes";
    }

    if (languageTitle) {
        languageTitle.textContent = lang === "bn" ? "ভাষা" : "Language";
    }
}

updateSettingsLanguage();

if (languageSelect) {
    languageSelect.addEventListener("change", updateSettingsLanguage);

 const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const isDark = document.body.classList.contains("dark-mode");

    if (lang === "bn") {
        themeToggle.textContent = isDark ? "লাইট মোড" : "ডার্ক মোড";
    } else {
        themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
}   

const homeLink = document.getElementById("homeLink");

if (homeLink) {
    homeLink.textContent = lang === "bn" ? "← হোম" : "← Home";
}

const menuSettings = document.getElementById("menuSettings");

if (menuSettings) {
    menuSettings.textContent = lang === "bn" ? "সেটিংস" : "Settings";
}

const menuHome = document.getElementById("menuHome");

if (menuHome) {
    menuHome.textContent = lang === "bn" ? "হোম" : "Home";
}
    
    
    
}













function translateHomeTools() {
    const lang = localStorage.getItem("language") || "en";

    const tools = [
        ["word-counter", "Word Counter", "শব্দ গণনা"],
        ["text-converter", "Text Converter", "টেক্সট রূপান্তর"],
        ["character-counter", "Character Counter", "অক্ষর গণনা"],
        ["case-converter", "Case Converter", "অক্ষরের ধরন পরিবর্তন"],
        ["calculator", "Calculator", "ক্যালকুলেটর"],
        ["remove-extra-spaces", "Remove Extra Spaces", "অতিরিক্ত ফাঁকা স্থান সরান"],
        ["qr-generator", "QR Code Generator", "কিউআর কোড জেনারেটর"],
        ["password-generator", "Password Generator", "পাসওয়ার্ড জেনারেটর"],
        ["tic-tac-toe", "Tic-Tac-Toe Game", "টিক-ট্যাক-টো গেম"]
    ];

    tools.forEach(([id, english, bangla]) => {
        const title = lang === "bn" ? bangla : english;

        const heading = document.querySelector(`#${id} h2`);
        if (heading) {
            heading.textContent = title;
        }

        const card = document.querySelector(`.tools a[href="#${id}"]`);
        if (card) {
            const cardTitle = card.querySelector("h3");
            if (cardTitle) {
                cardTitle.textContent = title;
            } else {
                card.textContent = title;
            }
        }
    });

    const qrCard = document.querySelector('.tools a[href="qr-generator.html"]');
    if (qrCard) {
        qrCard.textContent = lang === "bn" ? "কিউআর কোড জেনারেটর" : "QR Code Generator";
    }
}

translateHomeTools();









function translateDescriptions() {
    const lang = localStorage.getItem("language") || "en";

    const descriptions = [
        ["word-counter", "Count words and characters.", "শব্দ ও অক্ষর গণনা করুন।"],
        ["text-converter", "Convert uppercase and lowercase.", "বড় ও ছোট হাতের অক্ষর পরিবর্তন করুন।"],
        ["character-counter", "Count characters with and without spaces.", "স্পেসসহ ও স্পেস ছাড়া অক্ষর গণনা করুন।"],
        ["case-converter", "Convert text to uppercase, lowercase or title case.", "লেখার অক্ষরের ধরন পরিবর্তন করুন।"],
        ["calculator", "Perform basic calculations.", "সাধারণ হিসাব করুন।"],
        ["remove-extra-spaces", "Remove unnecessary spaces from text.", "লেখা থেকে অতিরিক্ত স্পেস সরান।"]
    ];

    descriptions.forEach(([id, english, bangla]) => {
        const description = document.querySelector(
            `.tools a[href="#${id}"] p`
        );

        if (description) {
            description.textContent = lang === "bn" ? bangla : english;
        }
    });
}

translateDescriptions();










function translateHero() {
    const lang = localStorage.getItem("language") || "en";
    const title = document.querySelector(".hero h2");
    const description = document.querySelector(".hero p");

    if (title) {
        title.textContent = lang === "bn"
            ? "ফ্রি অনলাইন টুলস"
            : "Free Online Tools";
    }

    if (description) {
        description.textContent = lang === "bn"
            ? "দৈনন্দিন কাজের সব টুলস এক জায়গায়।"
            : "All your daily tools in one place.";
    }
}

translateHero();







function translateWordCounter() {
    const lang = localStorage.getItem("language") || "en";
    const input = document.getElementById("inputText");
    const clearBtn = document.getElementById("clearBtn");

    if (input) {
        input.placeholder = lang === "bn"
            ? "এখানে লেখা টাইপ বা পেস্ট করুন..."
            : "Type or paste your text here...";
    }

    if (clearBtn) {
        clearBtn.textContent = lang === "bn"
            ? "লেখা মুছুন"
            : "Clear Text";
    }
}

translateWordCounter();








function translateTextConverter() {
    const lang = localStorage.getItem("language") || "en";

    const input = document.getElementById("converterText");
    const copyBtn = document.getElementById("copyBtn");

    if (input) {
        input.placeholder = lang === "bn"
            ? "এখানে লেখা টাইপ বা পেস্ট করুন..."
            : "Type or paste your text here...";
    }

    if (copyBtn) {
        copyBtn.textContent = lang === "bn"
            ? "লেখা কপি করুন"
            : "Copy Text";
    }
}

translateTextConverter();





function translateCharacterCounter() {
    const lang = localStorage.getItem("language") || "en";
    const input = document.getElementById("characterText");
    const heading = document.querySelector("#character-counter h2");

    if (heading) {
        heading.textContent = lang === "bn"
            ? "অক্ষর গণনা"
            : "Character Counter";
    }

    if (input) {
        input.placeholder = lang === "bn"
            ? "এখানে লেখা টাইপ বা পেস্ট করুন..."
            : "Type or paste your text here...";
    }
}

translateCharacterCounter();







function translateCaseConverter() {
    const lang = localStorage.getItem("language") || "en";

    const heading = document.querySelector("#case-converter h2");
    const input = document.getElementById("caseText");
    const titleBtn = document.querySelector(
        '#case-converter button[onclick="toTitleCase()"]'
    );

    if (heading) {
        heading.textContent = lang === "bn"
            ? "অক্ষরের ধরন পরিবর্তন"
            : "Case Converter";
    }

    if (input) {
        input.placeholder = lang === "bn"
            ? "এখানে লেখা লিখুন"
            : "Enter your text here";
    }

    if (titleBtn) {
        titleBtn.textContent = lang === "bn"
            ? "শিরোনাম আকারে"
            : "Title Case";
    }
}

translateCaseConverter();






function translateCalculator() {
    const lang = localStorage.getItem("language") || "en";
    const section = document.getElementById("calculator");

    if (!section) return;

    const bn = lang === "bn";

    section.querySelector("h2").textContent =
        bn ? "ক্যালকুলেটর" : "Calculator";

    document.getElementById("num1").placeholder =
        bn ? "প্রথম সংখ্যা লিখুন" : "Enter first number";

    document.getElementById("num2").placeholder =
        bn ? "দ্বিতীয় সংখ্যা লিখুন" : "Enter second number";

    const operations = {
        "+": ["Addition (+)", "যোগ (+)"],
        "-": ["Subtraction (-)", "বিয়োগ (-)"],
        "*": ["Multiplication (*)", "গুণ (*)"],
        "/": ["Division (/)", "ভাগ (/)"]
    };

    section.querySelectorAll("#operation option").forEach(option => {
        option.textContent = operations[option.value][bn ? 1 : 0];
    });

    section.querySelector("button").textContent =
        bn ? "হিসাব করুন" : "Calculate";
}

translateCalculator();






function translateExtraSpaces() {
    const section = document.getElementById("remove-extra-spaces");
    if (!section) return;

    const bn = localStorage.getItem("language") === "bn";

    section.querySelector("h2").textContent =
        bn ? "অতিরিক্ত স্পেস সরান" : "Remove Extra Spaces";

    section.querySelector("textarea").placeholder =
        bn ? "এখানে লেখা টাইপ বা পেস্ট করুন..."
           : "Type or paste your text here...";

    section.querySelector("button").textContent =
        bn ? "স্পেস সরান" : "Remove Spaces";
}

translateExtraSpaces();






function translatePasswordGenerator() {
    const section = document.getElementById("password-generator");
    if (!section) return;

    const bn = localStorage.getItem("language") === "bn";

    section.querySelector("h2").textContent =
        bn ? "পাসওয়ার্ড জেনারেটর" : "Password Generator";

    section.querySelector("label").textContent =
        bn ? "পাসওয়ার্ডের দৈর্ঘ্য" : "Password Length";

    section.querySelector("button").textContent =
        bn ? "পাসওয়ার্ড তৈরি করুন" : "Generate Password";
}

translatePasswordGenerator();





function translateTicTacToe() {
    const section = document.getElementById("tic-tac-toe");
    if (!section) return;

    const bn = localStorage.getItem("language") === "bn";

    section.querySelector("h2").textContent =
        bn ? "টিক-ট্যাক-টো গেম" : "Tic-Tac-Toe Game";

    section.querySelector("#resetGame").textContent =
        bn ? "আবার শুরু করুন" : "Restart Game";
}

translateTicTacToe();
















