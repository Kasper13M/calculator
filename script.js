const display = document.getElementById("display");
const history = document.getElementById("history");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);

    // Create history item
    const historyItem = document.createElement("div");
    historyItem.textContent = `${expression} = ${result}`;

    // Add newest calculation on top
    history.prepend(historyItem);

    // Show result on display
    display.value = result;

  } catch {
    display.value = "Error";
  }
}