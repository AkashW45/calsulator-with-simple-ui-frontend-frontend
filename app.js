// Calculator state
let currentInput = '0';
let previousInput = '';
let operator = null;
let waitingForSecondOperand = false;

// DOM elements
const display = document.getElementById('display');

// Update display
function updateDisplay() {
  display.textContent = currentInput;
}

// Number input
function inputNumber(value) {
  if (waitingForSecondOperand) {
    currentInput = value;
    waitingForSecondOperand = false;
  } else {
    currentInput = currentInput === '0' ? value : currentInput + value;
  }
  updateDisplay();
}

// Decimal point
function inputDecimal() {
  if (waitingForSecondOperand) {
    currentInput = '0.';
    waitingForSecondOperand = false;
    updateDisplay();
    return;
  }
  if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

// Operator
function handleOperator(op) {
  const input = parseFloat(currentInput);
  if (operator && waitingForSecondOperand) {
    operator = op;
    return;
  }
  if (previousInput === '') {
    previousInput = input;
  } else if (operator) {
    const result = calculate(previousInput, input, operator);
    currentInput = String(result);
    previousInput = result;
  }
  waitingForSecondOperand = true;
  operator = op;
  updateDisplay();
}

// Calculate
function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 'Error';
    default: return b;
  }
}

// Equals
function performEquals() {
  if (operator === null) return;
  const input = parseFloat(currentInput);
  const result = calculate(previousInput, input, operator);
  currentInput = String(result);
  previousInput = '';
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

// Clear
function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

// Event listeners
document.querySelectorAll('.btn[data-value]').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    if (value === '.') {
      inputDecimal();
    } else if (value >= '0' && value <= '9') {
      inputNumber(value);
    }
  });
});

document.querySelectorAll('.operator').forEach(button => {
  button.addEventListener('click', () => {
    handleOperator(button.dataset.value);
  });
});

document.getElementById('equals').addEventListener('click', performEquals);
document.getElementById('clear').addEventListener('click', clearAll);

// Initialize display
updateDisplay();