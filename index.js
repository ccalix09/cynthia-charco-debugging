const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  if (guess < 1 || guess > 99) { // STRETCH GOAL: Should not be able to submit number less than 1 and number higher than 99
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = "Please enter a number between 1 and 99."
    guessInput.value = '';
    return;
  }
  attempts = attempts + 1;

  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;

  } else { //BUG FIXED: Added else
    if(guess < targetNumber) { // BUG FIXED: Removed extra if 
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = ''; // BUG FIXED: Edited so that too high message appears
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';

    if (remainingAttempts === 1) {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> 1 guess remaining`; // STRETCH GOAL: If one guess is remaining should display as singular otherwise plural
    } else {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    }
    
    if (attempts === maxNumberOfAttempts) {
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  guessInput.value = '';

  resetButton.style.display = '';
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) { // BUG FIXED: Changed <= to <
    messages[elementIndex].style.display = 'none';
  }
}

function setup() { // BUG FIXED: Changed "funtion" to "function"
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0; // BUG FIXED: Changed number of "maxNumberOfAttempts = 0" to "attempts = 0" 

  // Enable the input and submit button
  submitButton.disabled = false; // BUG FIXED: Changed "disabeld" to disabled"
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
