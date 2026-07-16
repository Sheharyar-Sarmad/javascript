


let randomNumber = parseInt(Math.random() * 100 + 1);
console.log(randomNumber);


let submit = document.querySelector("#subt");
let userInput = document.querySelector("#guessfield");
let guessslot = document.querySelector(".guesses");
let remaining = document.querySelector(".lastResults");
let lowOhi = document.querySelector(".lowOhi"); 
let startOver = document.querySelector(".resultParas");
const p = document.querySelector("p"); 



let prevGuess = [];
let numGuess = 1;

let playGame = true;

if (playGame) {
    submit.addEventListener('click', function(e) {
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("Please enter a valid number");
    } else if (guess < 1) {
        alert("Please enter a number greater than 1");
    } else if (guess > 100) {
        alert("Please enter a number less than 100");
    } else {
        prevGuess.push(guess);
        if (numGuess === 10) {
            displayGuess(guess);
            displayMessage(`Game Over. The random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage("You guessed it right!");
        endGame();
    } else if (guess < randomNumber) {
        displayMessage("Number is TOO low");
    } else if (guess > randomNumber) {
        displayMessage("Number is TOO high");
    }
}

function displayGuess(guess) {
    userInput.value = '';
    guessslot.innerHTML += `${guess} `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}

function displayMessage(message) {
    lowOhi.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
    userInput.value = '';
    userInput.setAttribute('disabled' , '');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start New Game</h2>`
    startOver.appendChild(p);
    playGame= false;
    newGame()
}

function newGame() {
 let newGame = document.querySelector("#newGame");

 newGame.addEventListener("click",function(w){
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = [];
    numGuess = 1;
    guessslot.innerHTML = '';
    remaining.innerHTML = `${11 - numGuess}`;
    userInput.removeAttribute('disabled');
    lowOhi.innerHTML = ''; 
    startOver.removeChild(p);
    playGame = true;
 })
}