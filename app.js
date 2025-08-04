/*-------------------------------- Constants --------------------------------*/
const OPERATORS = ['+', '-', '*', '/'];
const CLEAR_KEY = 'C';
const EQUALS_KEY = '=';

/*-------------------------------- Variables --------------------------------*/
let currentInput = '';
let previousInput = '';
let operator = '';

/*------------------------ Cached Element References ------------------------*/
const displayEl = document.querySelector('.display');
const calculator = document.querySelector('#calculator');

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', handleClick);

/*-------------------------------- Functions --------------------------------*/
function handleClick(event) {
  const target = event.target;


  if (target.classList.contains('number')) {
    handleNumber(target.innerText);
  } else if (target.classList.contains('operator')) {
    handleOperator(target.innerText);
  } else if (target.classList.contains('equals')) {
    handleEquals();
  }

  updateDisplay();
}

function handleNumber(num) {
  currentInput += num;
}

function handleOperator(op) {
  if (op === CLEAR_KEY) {
    clearCalculator();
    return;
  }

  if (currentInput === '') return;

  if (previousInput && operator) {
    handleEquals();
  }

  operator = op;
  previousInput = currentInput;
  currentInput = '';
}

function handleEquals() {
  const a = parseFloat(previousInput);
  const b = parseFloat(currentInput);
  let result = 0;

  if (isNaN(a) || isNaN(b)) return;

  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      result = b !== 0 ? a / b : 'Error';
      break;
    default:
      return;
  }

  currentInput = result.toString();
  previousInput = '';
  operator = '';
}

function clearCalculator() {
  currentInput = '';
  previousInput = '';
  operator = '';
}

function updateDisplay() {
  displayEl.innerText = currentInput || previousInput || '0';
}


/* There are a few things that I wasn't sure how to fix, and I'm already late in it. 
I didn't know how to remove the part where if it's "2+2=4" and then you click on numbers it would be like "43241" etc.
I'm not sure how to exactly remove that. Overall I struggled with this one, being short on time didn't help.
I did ask one of my friends who is a JS dev for a little bit of help, not gonna lie, but otherwise I still struggled. It's satisfying to see it work in the end though. Sorry it's late */
