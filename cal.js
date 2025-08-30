// script.js

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

let input = "";

function updateDisplay() {
  display.value = input || "0";
}

buttons.forEach((btn) => {
  const value = btn.getAttribute("data-value");
  if (value) {
    btn.addEventListener("click", () => {
      // Prevent multiple operators in a row
      const lastChar = input.slice(-1);
      if ("+-*/".includes(value) && "+-*/".includes(lastChar)) return;

      input += value;
      updateDisplay();
    });
  }
});

clearBtn.addEventListener("click", () => {
  input = "";
  updateDisplay();
});

equalsBtn.addEventListener("click", () => {
  try {
    const result = eval(input);
    input = result.toString();
    updateDisplay();
  } catch {
    input = "";
    display.value = "Error";
  }
});

// Optional: Keyboard input
document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789.+-*/";
  if (allowedKeys.includes(e.key)) {
    input += e.key;
    updateDisplay();
  } else if (e.key === "Enter") {
    try {
      input = eval(input).toString();
      updateDisplay();
    } catch {
      input = "";
      display.value = "Error";
    }
  } else if (e.key === "Backspace") {
    input = input.slice(0, -1);
    updateDisplay();
  } else if (e.key === "Escape") {
    input = "";
    updateDisplay();
  }
});
