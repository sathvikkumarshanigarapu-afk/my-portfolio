
const display = document.getElementById("display");
const previous = document.getElementById("previous");
const historyList = document.getElementById("history-list");

let expression = "";

function updateDisplay() {
    display.value = expression || "0";
}

function appendValue(value) {
    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();
        if (currentNumber.includes(".")) return;
    }

    if (["+", "-", "*", "/", "%"].includes(value)) {
        if (!expression && value !== "-") return;

        if (/[+\-*/%]$/.test(expression)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = "";
    previous.textContent = "Ready to calculate";
    updateDisplay();
}

function deleteNumber() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        const formatted = String(Number(result.toFixed(10)));

        previous.textContent = expression + " =";
        addToHistory(expression, formatted);

        expression = formatted;
        updateDisplay();

    } catch (error) {
        previous.textContent = "Invalid calculation";
        expression = "";
        display.value = "Error";
    }
}

function addToHistory(exp, result) {
    const empty = historyList.querySelector(".empty");
    if (empty) empty.remove();

    const item = document.createElement("li");
    item.textContent = `${exp} = ${result}`;
    historyList.prepend(item);
}

function clearHistory() {
    historyList.innerHTML = '<li class="empty">No calculations yet</li>';
}

document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.value !== undefined) {
        appendValue(button.dataset.value);
    }

    if (button.dataset.action === "clear") clearDisplay();
    if (button.dataset.action === "delete") deleteNumber();
    if (button.dataset.action === "calculate") calculate();
});

document.getElementById("clear-history").addEventListener("click", clearHistory);

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9.+\-*/%]$/.test(key)) {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearDisplay();
    }
});

updateDisplay();
