// =========================
// EasyTools - Language
// =========================

function isBangla() {
    return localStorage.getItem("language") === "bn";
}

function translate(english, bangla) {
    return isBangla() ? bangla : english;
}

// Language Settings
const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {
    languageSelect.value = isBangla() ? "bn" : "en";

    languageSelect.addEventListener("change", function () {
        const language = this.value === "bn" ? "bn" : "en";

        localStorage.setItem("language", language);
        location.reload();
    });
}


// =========================
// Side Menu
// =========================

const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");

if (menuBtn && sideMenu) {
    sideMenu.classList.remove("active");
    sideMenu.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        const isOpen = sideMenu.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    sideMenu.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    document.addEventListener("click", function (event) {
        if (
            !sideMenu.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sideMenu.classList.remove("active");
            sideMenu.classList.remove("open");

            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open menu");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            sideMenu.classList.remove("active");
            sideMenu.classList.remove("open");

            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open menu");
        }
    });
}


// =========================
// Dark Mode - Deep Teal
// =========================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("dark-mode", dark);

    if (themeToggle) {

        // Home Page Header Icon
        if (themeToggle.classList.contains("header-theme-btn")) {

            themeToggle.textContent = dark ? "☀️" : "🌙";

            themeToggle.setAttribute(
                "aria-label",
                dark ? "Switch to light mode" : "Switch to dark mode"
            );

            themeToggle.setAttribute(
                "title",
                dark ? "Light Mode" : "Dark Mode"
            );

        } else {

            // Other Pages - Original Text Button
            themeToggle.textContent = dark
                ? translate("Light Mode", "লাইট মোড")
                : translate("Dark Mode", "ডার্ক মোড");

            themeToggle.setAttribute(
                "aria-label",
                dark ? "Switch to light mode" : "Switch to dark mode"
            );
        }
    }
}


// Load Saved Theme
const savedTheme = localStorage.getItem("theme");
const savedDarkMode = localStorage.getItem("darkMode");

let darkEnabled = false;

if (savedTheme !== null) {
    darkEnabled = savedTheme === "dark";

} else if (savedDarkMode !== null) {
    darkEnabled = savedDarkMode === "true";
}

applyTheme(darkEnabled);


// Theme Toggle Button
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const dark = !document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", dark ? "dark" : "light");
        localStorage.setItem("darkMode", String(dark));

        applyTheme(dark);
    });
}


// =========================
// Share Website
// =========================

const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {
    shareBtn.addEventListener("click", async function (event) {
        event.preventDefault();

        const url = new URL(
            "index.html",
            window.location.href
        ).href;

        try {
            if (navigator.share) {

                await navigator.share({
                    title: "EasyTools",
                    url: url
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(url);

                alert(translate(
                    "Link copied!",
                    "লিংক কপি হয়েছে!"
                ));

            } else {

                prompt(
                    translate("Copy this link:", "লিংকটি কপি করো:"),
                    url
                );
            }

        } catch (error) {

            if (error.name !== "AbortError") {
                prompt(
                    translate("Copy this link:", "লিংকটি কপি করো:"),
                    url
                );
            }
        }
    });
}


// =========================
// Word Counter
// =========================

const inputText = document.getElementById("inputText");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const clearBtn = document.getElementById("clearBtn");

function updateWordCount() {
    if (!inputText || !wordCount || !charCount) return;

    const text = inputText.value;
    const trimmed = text.trim();

    const words = trimmed ? trimmed.split(/\s+/u).length : 0;

    wordCount.textContent =
        translate("Words: ", "শব্দ: ") + words;

    charCount.textContent =
        translate("Characters: ", "অক্ষর: ") + text.length;
}

if (inputText) {
    inputText.addEventListener("input", updateWordCount);
    updateWordCount();
}

if (clearBtn && inputText) {
    clearBtn.addEventListener("click", function () {
        inputText.value = "";
        updateWordCount();
    });
}


// =========================
// Text Converter
// =========================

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
        if (!converterText.value) return;

        try {
            await navigator.clipboard.writeText(converterText.value);

            if (copyStatus) {
                copyStatus.textContent =
                    translate("Copied!", "কপি হয়েছে!");
            }

        } catch (error) {

            if (copyStatus) {
                copyStatus.textContent = translate(
                    "Copy failed. Select the text to copy.",
                    "কপি হয়নি। লেখাটি সিলেক্ট করে কপি করো।"
                );
            }
        }
    });
}


// =========================
// Character Counter
// =========================

const characterText = document.getElementById("characterText");
const characterTotal = document.getElementById("characterTotal");
const characterNoSpaces = document.getElementById("characterNoSpaces");

function updateCharacterCount() {
    if (!characterText || !characterTotal || !characterNoSpaces) {
        return;
    }

    const text = characterText.value;

    characterTotal.textContent =
        translate("With spaces: ", "স্পেসসহ: ") +
        Array.from(text).length;

    characterNoSpaces.textContent =
        translate("Without spaces: ", "স্পেস ছাড়া: ") +
        Array.from(text.replace(/\s/gu, "")).length;
}

if (characterText) {
    characterText.addEventListener("input", updateCharacterCount);
    updateCharacterCount();
}


// =========================
// Calculator
// =========================

function calculate() {
    const first = document.getElementById("num1");
    const second = document.getElementById("num2");
    const operation = document.getElementById("operation");
    const result = document.getElementById("calcResult");

    if (!first || !second || !operation || !result) return;

    if (first.value === "" || second.value === "") {
        result.textContent = translate(
            "Enter both numbers.",
            "দুটি সংখ্যা লিখো।"
        );
        return;
    }

    const a = Number(first.value);
    const b = Number(second.value);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        result.textContent = translate(
            "Enter valid numbers.",
            "সঠিক সংখ্যা লিখো।"
        );
        return;
    }

    let answer;

    switch (operation.value) {

        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":

            if (b === 0) {
                result.textContent = translate(
                    "Cannot divide by zero.",
                    "শূন্য দিয়ে ভাগ করা যায় না।"
                );
                return;
            }

            answer = a / b;
            break;

        default:
            result.textContent = translate(
                "Select an operation.",
                "একটি অপারেশন নির্বাচন করো।"
            );
            return;
    }

    result.textContent =
        translate("Result: ", "ফলাফল: ") + answer;
}


// =========================
// Remove Extra Spaces
// =========================

function removeExtraSpaces() {
    const field = document.getElementById("spaceText");
    const result = document.getElementById("spaceResult");

    if (!field || !result) return;

    result.textContent = field.value
        .replace(/[^\S\r\n]+/gu, " ")
        .replace(/ *\n */gu, "\n")
        .replace(/\n{3,}/gu, "\n\n")
        .trim();
}


// =========================
// QR Code Generator
// =========================

function generateQR() {
    const field = document.getElementById("qrText");
    const result = document.getElementById("qrResult");
    const downloadBtn = document.getElementById("downloadQR");

    if (!field || !result) return;

    const text = field.value.trim();

    result.replaceChildren();

    if (downloadBtn) downloadBtn.hidden = true;

    if (!text) {
        result.textContent = translate(
            "Enter text or a link.",
            "লেখা অথবা লিংক দাও।"
        );
        return;
    }

    if (typeof QRCode === "undefined") {
        result.textContent = translate(
            "QR library could not load.",
            "QR লাইব্রেরি লোড হয়নি।"
        );
        return;
    }

    try {
        new QRCode(result, {
            text: text,
            width: 220,
            height: 220,
            correctLevel: QRCode.CorrectLevel.M
        });

        if (downloadBtn) downloadBtn.hidden = false;

    } catch (error) {

        result.replaceChildren();

        result.textContent = translate(
            "Could not generate QR code.",
            "QR কোড তৈরি হয়নি।"
        );
    }
}

function downloadQR() {
    const result = document.getElementById("qrResult");

    if (!result) return;

    const canvas = result.querySelector("canvas");
    const image = result.querySelector("img");

    const url = canvas
        ? canvas.toDataURL("image/png")
        : image ? image.src : "";

    if (!url) return;

    const link = document.createElement("a");

    link.href = url;
    link.download = "EasyTools-QR.png";

    document.body.appendChild(link);
    link.click();
    link.remove();
}


// =========================
// Password Generator
// =========================

function generatePassword() {
    const lengthInput = document.getElementById("passwordLength");
    const result = document.getElementById("passwordResult");

    if (!lengthInput || !result) return;

    const length = Number(lengthInput.value);

    if (!Number.isInteger(length) || length < 8 || length > 64) {
        result.textContent = translate(
            "Enter a length between 8 and 64.",
            "৮ থেকে ৬৪-এর মধ্যে দৈর্ঘ্য দাও।"
        );
        return;
    }

    if (!window.crypto || !window.crypto.getRandomValues) {
        result.textContent = translate(
            "Secure random generation is unavailable.",
            "নিরাপদ পাসওয়ার্ড তৈরি করা যাচ্ছে না।"
        );
        return;
    }

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789!@#$%^&*";

    let password = "";

    const limit = Math.floor(256 / chars.length) * chars.length;

    while (password.length < length) {
        const bytes = new Uint8Array(32);

        window.crypto.getRandomValues(bytes);

        for (const byte of bytes) {
            if (byte < limit) {
                password += chars[byte % chars.length];

                if (password.length === length) break;
            }
        }
    }

    result.textContent = password;
}


// =========================
// Tic-Tac-Toe Game
// =========================

const cells = document.querySelectorAll("#gameBoard .cell");
const gameStatus = document.getElementById("gameStatus");
const resetGame = document.getElementById("resetGame");

let currentPlayer = "X";
let gameOver = false;
let board = Array(9).fill("");

const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateGameTurn() {
    if (!gameStatus) return;

    gameStatus.textContent = translate(
        "Player " + currentPlayer + "'s turn",
        "প্লেয়ার " + currentPlayer + "-এর পালা"
    );
}

cells.forEach(function (cell, index) {

    cell.addEventListener("click", function () {

        if (gameOver || board[index]) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        const won = winningLines.some(function (line) {
            return line.every(function (i) {
                return board[i] === currentPlayer;
            });
        });

        if (won) {
            gameOver = true;

            if (gameStatus) {
                gameStatus.textContent = translate(
                    "Player " + currentPlayer + " wins!",
                    "প্লেয়ার " + currentPlayer + " জিতেছে!"
                );
            }

            return;
        }

        if (board.every(Boolean)) {
            gameOver = true;

            if (gameStatus) {
                gameStatus.textContent = translate(
                    "Draw!",
                    "ড্র!"
                );
            }

            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        updateGameTurn();
    });
});

if (cells.length === 9) {
    updateGameTurn();
}

if (resetGame) {
    resetGame.addEventListener("click", function () {

        board = Array(9).fill("");
        currentPlayer = "X";
        gameOver = false;

        cells.forEach(function (cell) {
            cell.textContent = "";
        });

        updateGameTurn();
    });
}


// =========================
// Text to Speech
// =========================

const speechText = document.getElementById("speechText");
const speechLanguage = document.getElementById("speechLanguage");
const speechRate = document.getElementById("speechRate");

const speechPlay = document.getElementById("speechPlay");
const speechPause = document.getElementById("speechPause");
const speechStop = document.getElementById("speechStop");

const speechStatus = document.getElementById("speechStatus");

let currentUtterance = null;

function setSpeechStatus(message) {
    if (speechStatus) {
        speechStatus.textContent = message;
    }
}

if (speechPlay && speechText) {

    if (!("speechSynthesis" in window)) {

        speechPlay.disabled = true;

        if (speechPause) speechPause.disabled = true;
        if (speechStop) speechStop.disabled = true;

        setSpeechStatus(translate(
            "Text to Speech is not supported in this browser.",
            "এই ব্রাউজারে Text to Speech কাজ করে না।"
        ));

    } else {

        const synth = window.speechSynthesis;

        // Play Button
        speechPlay.addEventListener("click", function () {

            const text = speechText.value.trim();

            if (!text) {
                setSpeechStatus(translate(
                    "Enter some text first.",
                    "আগে কিছু লেখা দাও।"
                ));
                return;
            }

            if (synth.paused && currentUtterance) {

                synth.resume();

                setSpeechStatus(
                    translate("Playing...", "পড়া হচ্ছে...")
                );

                return;
            }

            currentUtterance = null;
            synth.cancel();

            const utterance = new SpeechSynthesisUtterance(text);

            utterance.lang = speechLanguage
                ? speechLanguage.value
                : "en-US";

            const rate = speechRate
                ? Number(speechRate.value)
                : 1;

            utterance.rate =
                Number.isFinite(rate) && rate >= 0.1 && rate <= 10
                    ? rate
                    : 1;

            const voices = synth.getVoices();

            const language = utterance.lang.toLowerCase();
            const baseLanguage = language.split("-")[0];

            const voice = voices.find(function (v) {
                return v.lang.toLowerCase() === language;
            }) || voices.find(function (v) {
                return v.lang.toLowerCase().split("-")[0] === baseLanguage;
            });

            if (voice) {
                utterance.voice = voice;
            }

            currentUtterance = utterance;

            utterance.onstart = function () {

                if (currentUtterance !== utterance) return;

                setSpeechStatus(
                    translate("Playing...", "পড়া হচ্ছে...")
                );
            };

            utterance.onend = function () {

                if (currentUtterance !== utterance) return;

                currentUtterance = null;

                setSpeechStatus(
                    translate("Finished.", "পড়া শেষ।")
                );
            };

            utterance.onerror = function () {

                if (currentUtterance !== utterance) return;

                currentUtterance = null;

                setSpeechStatus(
                    translate(
                        "Speech could not be completed.",
                        "লেখাটি পড়া সম্ভব হয়নি।"
                    )
                );
            };

            setSpeechStatus(
                translate("Starting...", "শুরু হচ্ছে...")
            );

            synth.speak(utterance);
        });


        // Pause / Resume Button
        if (speechPause) {

            speechPause.addEventListener("click", function () {

                if (!currentUtterance) {
                    setSpeechStatus(
                        translate(
                            "Nothing is playing.",
                            "কিছু পড়া হচ্ছে না।"
                        )
                    );
                    return;
                }

                if (synth.paused) {

                    synth.resume();

                    setSpeechStatus(
                        translate("Playing...", "পড়া হচ্ছে...")
                    );

                } else if (synth.speaking) {

                    synth.pause();

                    setSpeechStatus(
                        translate("Paused.", "বিরতি দেওয়া হয়েছে।")
                    );
                }
            });
        }


        // Stop Button
        if (speechStop) {

            speechStop.addEventListener("click", function () {

                if (synth.speaking || synth.paused) {
                    synth.cancel();
                }

                currentUtterance = null;

                setSpeechStatus(
                    translate("Stopped.", "বন্ধ করা হয়েছে।")
                );
            });
        }
    }
}
