// Language Helper
function isBangla() {
    return localStorage.getItem("language") === "bn";
}

function translate(english, bangla) {
    return isBangla() ? bangla : english;
}


// Word Counter
const input = document.getElementById("inputText");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const clearBtn = document.getElementById("clearBtn");

function updateCount() {
    if (!input || !wordCount || !charCount) return;

    const text = input.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;

    wordCount.textContent =
        translate("Words: ", "শব্দ: ") + words;

    charCount.textContent =
        translate("Characters: ", "অক্ষর: ") + input.value.length;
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

            if (copyStatus) {
                copyStatus.textContent =
                    translate("Text copied!", "লেখা কপি হয়েছে!");
            }
        } catch {
            if (copyStatus) {
                copyStatus.textContent = translate(
                    "Copy failed. Copy manually.",
                    "কপি হয়নি। নিজে কপি করুন।"
                );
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
    const first = document.getElementById("num1");
    const second = document.getElementById("num2");
    const operation = document.getElementById("operation");
    const result = document.getElementById("calcResult");

    if (!first || !second || !operation || !result) return;

    if (first.value === "" || second.value === "") {
        result.textContent = translate(
            "Please enter both numbers.",
            "দুটি সংখ্যা লিখুন।"
        );
        return;
    }

    const num1 = Number(first.value);
    const num2 = Number(second.value);

    let answer;

    if (operation.value === "+") {
        answer = num1 + num2;
    } else if (operation.value === "-") {
        answer = num1 - num2;
    } else if (operation.value === "*") {
        answer = num1 * num2;
    } else if (operation.value === "/") {
        if (num2 === 0) {
            result.textContent = translate(
                "Cannot divide by zero.",
                "শূন্য দিয়ে ভাগ করা যায় না।"
            );
            return;
        }

        answer = num1 / num2;
    } else {
        result.textContent = translate(
            "Select an operation.",
            "একটি অপারেশন নির্বাচন করুন।"
        );
        return;
    }

    result.textContent =
        translate("Result: ", "ফলাফল: ") + answer;
}


// Dark Mode
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark
        ? translate("Light Mode", "লাইট মোড")
        : translate("Dark Mode", "ডার্ক মোড");
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateThemeButton();
    });
}


// Character Counter
const characterText = document.getElementById("characterText");

function updateCharacterCount() {
    if (!characterText) return;

    const text = characterText.value;
    const total = document.getElementById("characterTotal");
    const noSpaces = document.getElementById("characterNoSpaces");

    if (total) {
        total.textContent =
            translate("With spaces: ", "স্পেসসহ: ") + text.length;
    }

    if (noSpaces) {
        noSpaces.textContent =
            translate("Without spaces: ", "স্পেস ছাড়া: ") +
            text.replace(/\s/g, "").length;
    }
}

if (characterText) {
    characterText.addEventListener("input", updateCharacterCount);
}


// Case Converter
function toUpperCase() {
    const text = document.getElementById("caseText");

    if (text) {
        text.value = text.value.toUpperCase();
    }
}

function toLowerCase() {
    const text = document.getElementById("caseText");

    if (text) {
        text.value = text.value.toLowerCase();
    }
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

    result.textContent = translate(
        "Success! Extra spaces removed.",
        "অতিরিক্ত স্পেস সরানো হয়েছে।"
    );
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
        result.textContent = translate(
            "Please enter text or a link.",
            "লেখা অথবা লিংক লিখুন।"
        );
        return;
    }

    if (typeof QRCode === "undefined") {
        result.textContent = translate(
            "QR library did not load.",
            "QR লাইব্রেরি লোড হয়নি।"
        );
        return;
    }

    new QRCode(result, {
        text: text,
        width: 200,
        height: 200
    });

    downloadBtn.hidden = false;
    downloadBtn.style.setProperty(
        "display", "inline-block", "important"
    );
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
        result.textContent = translate(
            "Enter a length between 8 and 64.",
            "৮ থেকে ৬৪-এর মধ্যে একটি দৈর্ঘ্য লিখুন।"
        );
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
    if (!gameStatus) return;

    gameStatus.textContent = translate(
        `Player ${currentPlayer}'s turn`,
        `খেলোয়াড় ${currentPlayer}-এর পালা`
    );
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
            gameStatus.textContent = translate(
                `Player ${currentPlayer} Wins!`,
                `খেলোয়াড় ${currentPlayer} জিতেছে!`
            );

            gameStatus.classList.add("winner");
            gameActive = false;
            return;
        }
    }

    if (!gameState.includes("")) {
        gameStatus.textContent = translate(
            "It's a Draw!",
            "খেলা ড্র হয়েছে!"
        );

        gameStatus.classList.add("draw");
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurnText();
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];

    updateTurnText();

    if (gameStatus) {
        gameStatus.classList.remove("winner", "draw");
    }

    cells.forEach(cell => {
        cell.textContent = "";
    });
}

if (gameStatus && resetGame) {
    updateTurnText();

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


// Share Website
const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {
    shareBtn.addEventListener("click", async function (event) {
        event.preventDefault();

        try {
            if (navigator.share) {
                await navigator.share({
                    title: "EasyTools",
                    url: window.location.href
                });
            } else {
                await navigator.clipboard.writeText(window.location.href);

                alert(translate(
                    "Website link copied!",
                    "ওয়েবসাইটের লিংক কপি হয়েছে!"
                ));
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                alert(translate(
                    "Unable to share the link.",
                    "লিংক শেয়ার করা যায়নি।"
                ));
            }
        }
    });
}


// Language Settings
const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {
    languageSelect.value = localStorage.getItem("language") || "en";

    languageSelect.addEventListener("change", function () {
        localStorage.setItem("language", languageSelect.value);

        updateSettingsLanguage();
        translatePage();
    });
}


// Settings Translation
function updateSettingsLanguage() {
    const settingsTitle = document.getElementById("settingsTitle");
    const themesTitle = document.getElementById("themesTitle");
    const languageTitle = document.getElementById("languageTitle");
    const homeLink = document.getElementById("homeLink");

    if (settingsTitle) {
        settingsTitle.textContent = translate("Settings", "সেটিংস");
    }

    if (themesTitle) {
        themesTitle.textContent = translate("Themes", "থিম");
    }

    if (languageTitle) {
        languageTitle.textContent = translate("Language", "ভাষা");
    }

    if (homeLink) {
        homeLink.textContent = translate("← Home", "← হোম");
    }

    updateThemeButton();
}


// Menu Translation
function translateMenu() {
    const menuItems = [
        ["#menuHome", "Home", "হোম"],
        ["#menuSettings", "Settings", "সেটিংস"],
        ['a[href="history.html"]', "History", "ইতিহাস"],
        ["#shareBtn", "Share", "শেয়ার"],
        ['a[href="about.html"]', "About", "আমাদের সম্পর্কে"],
        ['a[href="contact.html"]', "Contact", "যোগাযোগ"]
    ];

    menuItems.forEach(([selector, english, bangla]) => {
        const item = document.querySelector(selector);

        if (item) {
            item.textContent = translate(english, bangla);
        }
    });
}


// Home Tools Translation
function translateHomeTools() {
    const tools = [
        ["word-counter", "Word Counter", "শব্দ গণনা"],
        ["text-converter", "Text Converter", "টেক্সট রূপান্তর"],
        ["character-counter", "Character Counter", "অক্ষর গণনা"],
        ["case-converter", "Case Converter", "অক্ষরের ধরন পরিবর্তন"],
        ["calculator", "Calculator", "ক্যালকুলেটর"],
        ["remove-extra-spaces", "Remove Extra Spaces", "অতিরিক্ত স্পেস সরান"],
        ["qr-generator", "QR Code Generator", "কিউআর কোড জেনারেটর"],
        ["password-generator", "Password Generator", "পাসওয়ার্ড জেনারেটর"],
        ["tic-tac-toe", "Tic-Tac-Toe Game", "টিক-ট্যাক-টো গেম"]
    ];

    tools.forEach(([id, english, bangla]) => {
        const title = translate(english, bangla);
        const heading = document.querySelector(`#${id} h2`);

        if (heading) {
            heading.textContent = title;
        }

        const card = document.querySelector(
            `.tools a[href="#${id}"]`
        );

        if (card) {
            const cardTitle = card.querySelector("h3");

            if (cardTitle) {
                cardTitle.textContent = title;
            } else {
                card.textContent = title;
            }
        }
    });

    const qrCard = document.querySelector(
        '.tools a[href="qr-generator.html"]'
    );

    if (qrCard) {
        const qrTitle = qrCard.querySelector("h3");

        const title = translate(
            "QR Code Generator",
            "কিউআর কোড জেনারেটর"
        );

        if (qrTitle) {
            qrTitle.textContent = title;
        } else {
            qrCard.textContent = title;
        }
    }
}


// Tool Descriptions Translation
function translateDescriptions() {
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
            description.textContent = translate(english, bangla);
        }
    });
}


// Hero Translation
function translateHero() {
    const title = document.querySelector(".hero h2");
    const description = document.querySelector(".hero p");

    if (title) {
        title.textContent = translate(
            "Free Online Tools",
            "ফ্রি অনলাইন টুলস"
        );
    }

    if (description) {
        description.textContent = translate(
            "All your daily tools in one place.",
            "দৈনন্দিন কাজের সব টুলস এক জায়গায়।"
        );
    }
}


// Word Counter Translation
function translateWordCounter() {
    if (input) {
        input.placeholder = translate(
            "Type or paste your text here...",
            "এখানে লেখা টাইপ বা পেস্ট করুন..."
        );
    }

    if (clearBtn) {
        clearBtn.textContent = translate(
            "Clear Text",
            "লেখা মুছুন"
        );
    }
}


// Text Converter Translation
function translateTextConverter() {
    if (converterText) {
        converterText.placeholder = translate(
            "Type or paste your text here...",
            "এখানে লেখা টাইপ বা পেস্ট করুন..."
        );
    }

    if (copyBtn) {
        copyBtn.textContent = translate(
            "Copy Text",
            "লেখা কপি করুন"
        );
    }

    if (upperBtn) {
        upperBtn.textContent = translate(
            "Uppercase",
            "বড় হাতের অক্ষর"
        );
    }

    if (lowerBtn) {
        lowerBtn.textContent = translate(
            "Lowercase",
            "ছোট হাতের অক্ষর"
        );
    }
}


// Character Counter Translation
function translateCharacterCounter() {
    if (characterText) {
        characterText.placeholder = translate(
            "Type or paste your text here...",
            "এখানে লেখা টাইপ বা পেস্ট করুন..."
        );
    }
}


// Case Converter Translation
function translateCaseConverter() {
    const section = document.getElementById("case-converter");

    if (!section) return;

    const input = document.getElementById("caseText");

    if (input) {
        input.placeholder = translate(
            "Enter your text here",
            "এখানে লেখা লিখুন"
        );
    }

    const buttons = [
        ['button[onclick="toUpperCase()"]', "Uppercase", "বড় হাতের অক্ষর"],
        ['button[onclick="toLowerCase()"]', "Lowercase", "ছোট হাতের অক্ষর"],
        ['button[onclick="toTitleCase()"]', "Title Case", "শিরোনাম আকারে"]
    ];

    buttons.forEach(([selector, english, bangla]) => {
        const button = section.querySelector(selector);

        if (button) {
            button.textContent = translate(english, bangla);
        }
    });
}


// Calculator Translation
function translateCalculator() {
    const section = document.getElementById("calculator");

    if (!section) return;

    const num1 = document.getElementById("num1");
    const num2 = document.getElementById("num2");
    const button = section.querySelector("button");

    if (num1) {
        num1.placeholder = translate(
            "Enter first number",
            "প্রথম সংখ্যা লিখুন"
        );
    }

    if (num2) {
        num2.placeholder = translate(
            "Enter second number",
            "দ্বিতীয় সংখ্যা লিখুন"
        );
    }

    const operations = {
        "+": ["Addition (+)", "যোগ (+)"],
        "-": ["Subtraction (-)", "বিয়োগ (-)"],
        "*": ["Multiplication (*)", "গুণ (*)"],
        "/": ["Division (/)", "ভাগ (/)"]
    };

    section.querySelectorAll("#operation option").forEach(option => {
        if (operations[option.value]) {
            option.textContent = translate(
                operations[option.value][0],
                operations[option.value][1]
            );
        }
    });

    if (button) {
        button.textContent = translate("Calculate", "হিসাব করুন");
    }
}


// Extra Spaces Translation
function translateExtraSpaces() {
    const section = document.getElementById("remove-extra-spaces");

    if (!section) return;

    const input = section.querySelector("textarea");
    const button = section.querySelector("button");

    if (input) {
        input.placeholder = translate(
            "Type or paste your text here...",
            "এখানে লেখা টাইপ বা পেস্ট করুন..."
        );
    }

    if (button) {
        button.textContent = translate(
            "Remove Spaces",
            "স্পেস সরান"
        );
    }
}


// Password Generator Translation
function translatePasswordGenerator() {
    const section = document.getElementById("password-generator");

    if (!section) return;

    const label = section.querySelector("label");
    const button = section.querySelector("button");

    if (label) {
        label.textContent = translate(
            "Password Length",
            "পাসওয়ার্ডের দৈর্ঘ্য"
        );
    }

    if (button) {
        button.textContent = translate(
            "Generate Password",
            "পাসওয়ার্ড তৈরি করুন"
        );
    }
}


// Tic-Tac-Toe Translation
function translateTicTacToe() {
    const section = document.getElementById("tic-tac-toe");

    if (!section) return;

    const button = section.querySelector("#resetGame");

    if (button) {
        button.textContent = translate(
            "Restart Game",
            "আবার শুরু করুন"
        );
    }

    if (gameActive) {
        updateTurnText();
    }
}


// QR Generator Translation
function translateQRPage() {
    const qrText = document.getElementById("qrText");

    if (!qrText) return;

    const section = qrText.closest(".tool-section");

    if (!section) return;

    const heading = section.querySelector("h2");
    const downloadBtn = document.getElementById("downloadQR");

    if (heading) {
        heading.textContent = translate(
            "QR Code Generator",
            "কিউআর কোড জেনারেটর"
        );
    }

    qrText.placeholder = translate(
        "Enter text or a link",
        "লেখা অথবা লিংক লিখুন"
    );

    const generateBtn = section.querySelector(
        'button[onclick*="generateQR"]'
    );

    if (generateBtn) {
        generateBtn.textContent = translate(
            "Generate QR Code",
            "কিউআর কোড তৈরি করুন"
        );
    }

    if (downloadBtn) {
        downloadBtn.textContent = translate(
            "Download QR Code",
            "কিউআর কোড ডাউনলোড করুন"
        );
    }
}


// Run All Translations
function translatePage() {
    document.documentElement.lang = isBangla() ? "bn" : "en";

    translateMenu();
    translateHomeTools();
    translateDescriptions();
    translateHero();
    translateWordCounter();
    translateTextConverter();
    translateCharacterCounter();
    translateCaseConverter();
    translateCalculator();
    translateExtraSpaces();
    translatePasswordGenerator();
    translateTicTacToe();
    translateQRPage();

    updateCount();
    updateCharacterCount();
    updateThemeButton();
}

updateSettingsLanguage();
translatePage();
