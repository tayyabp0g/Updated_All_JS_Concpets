// 1. Ek random number generate karein (1 se 100 ke darmiyan)
// Math.random() 0 se 1 ke darmiyan number deta hai, isliye 100 se multiply kar ke +1 karte hain.
let randomNumber = parseInt(Math.random() * 100 + 1);

// 2. HTML elements ko select karna
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('#start-new-game');

let p = document.createElement('p'); // New game button ke liye naya tag banaya

// 3. State Variables (Game ka data store karne ke liye)
let prevGuess = []; // User ne ab tak kya guess kiya hai uski array
let numGuess = 1;   // User konsi try kar raha hai
let playGame = true; // Kya game abhi chal raha hai?

// 4. Submit button par event lagana
if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault(); // Form submit ho kar page refresh na ho
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

// 5. Value ko validate karna (kya user ne theek number enter kiya hai?)
function validateGuess(guess) {
    if (isNaN(guess)) {
        alert('Please ek valid number enter karein!');
    } else if (guess < 1) {
        alert('Please 1 ya usse bara number enter karein!');
    } else if (guess > 100) {
        alert('Please 100 ya usse chota number enter karein!');
    } else {
        // Agar guess valid hai, toh usay array mein daal do
        prevGuess.push(guess);
        
        // Agar yeh 10th (aakhri) attempt tha
        if (numGuess === 10) {
            displayGuess(guess);
            displayMessage(`Game Over! Sahi number <b>${randomNumber}</b> tha.`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

// 6. Check karna ke kya guess theek hai?
function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage(`Mubarak ho! Aapne theek guess kiya! 🎉`);
        endGame();
    } else if (guess < randomNumber) {
        displayMessage(`Number TOOO LOW hai! (Bohot chota hai) 👇`);
    } else if (guess > randomNumber) {
        displayMessage(`Number TOOO HIGH hai! (Bohot bara hai) 👆`);
    }
}

// 7. UI Update karna (Input saaf karna, Remaining attempts update karna)
function displayGuess(guess) {
    userInput.value = ''; // input field khali kardo agle guess ke liye
    guessSlot.innerHTML += `${guess}, `; // array mein guess add kardo UI par
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`; // Baqi attempts minus karo
}

// 8. Message show karna
function displayMessage(message) {
    lowOrHi.innerHTML = `<h3>${message}</h3>`;
}

// 9. Game khatam hone ka logic
function endGame() {
    userInput.value = '';
    userInput.setAttribute('disabled', ''); // input block kardo
    p.innerHTML = `<button id="newGame">Start New Game</button>`;
    startOver.appendChild(p); // Naya button screen par show kardo
    playGame = false;
    newGame(); // Naya game shuru karne ka logic chalao
}

// 10. Game restart karne ka logic
function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function (e) {
        randomNumber = parseInt(Math.random() * 100 + 1); // Naya number socho
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${11 - numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);
        displayMessage('');
        playGame = true;
    });
}