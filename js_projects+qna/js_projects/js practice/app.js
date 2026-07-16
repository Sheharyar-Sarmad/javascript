const buttons = document.querySelectorAll(".btn");
const display = document.querySelector("input");

let currentInput = "";
let lastInput = "";
let operator = "";

function handleInput(value) {

  // CLEAR ALL (AC or ESC)
  if (value === "AC" || value === "Escape") {
    currentInput = "";
    lastInput = "";
    operator = "";
    display.value = "0";
    return;
  }

  // DELETE (DEL or Backspace)
  if (value === "DEL" || value === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput || "0";
    return;
  }

  // OPERATORS
  if (["+", "-", "−", "*", "×", "/", "÷", "%"].includes(value)) {
    if (currentInput === "") return;

    // Fix keyboard operators to match UI
    if (value === "*") value = "×";
    if (value === "/") value = "÷";
    if (value === "-") value = "−";

    operator = value;
    lastInput = currentInput;
    currentInput = "";
    return;
  }

  // EQUALS (Enter or =)
  if (value === "=" || value === "Enter") {
    if (currentInput === "" || lastInput === "") return;

    let num1 = parseFloat(lastInput);
    let num2 = parseFloat(currentInput);
    let result = 0;

    switch (operator) {
      case "+": result = num1 + num2; break;
      case "−": result = num1 - num2; break;
      case "×": result = num1 * num2; break;
      case "÷": result = num1 / num2; break;
      case "%": result = num1 % num2; break;
    }

    // SHOW RESULT IMMEDIATELY
    display.value = result;

    // Result becomes new input
    currentInput = result.toString();
    lastInput = "";
    operator = "";
    return;
  }

  // INPUT NUMBER OR DOT
  if (!isNaN(value) || value === ".") {
    currentInput += value;
    display.value = currentInput;
  }
}


// CLICK SUPPORT
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    handleInput(btn.textContent);
  });
});

// KEYBOARD SUPPORT
document.addEventListener("keydown", (e) => {
  handleInput(e.key);
});
