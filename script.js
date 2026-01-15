const display = document.getElementById("display");
const toggleBtn = document.getElementById("themeToggle");
const sound = document.getElementById("clickSound");

function playSound() {
    sound.currentTime = 0;
    sound.play();
}

function appendToDisplay(input) {
    playSound();
    const last = display.value.slice(-1);
    const operators = "+-*/";

    if (operators.includes(input) && operators.includes(last)) return;
    display.value += input;
}

function deleteLast() {
    playSound();
    display.value = display.value.slice(0, -1);
}

function calculate() {
    playSound();
    try {
        display.value = Function(`"use strict";return (${display.value})`)();
    } catch {
        display.value = "Error";
    }
}

/* Keyboard support */
document.addEventListener("keydown", e => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) appendToDisplay(e.key);
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
});

/* Theme toggle */
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggleBtn.textContent =
        document.body.classList.contains("light") ? "☀️" : "🌙";
});
