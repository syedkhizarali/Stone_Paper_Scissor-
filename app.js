// Game Variables
let userScore = 0;
let computerScore = 0;
const choices = {
    stone: '🪨',
    paper: '📄',
    scissor: '✂️'
};

// DOM Elements
const buttons = document.querySelectorAll('.btn');
const resetBtn = document.getElementById('resetBtn');
const resultText = document.querySelector('.result-text');
const userScoreDisplay = document.querySelector('.user-score');
const computerScoreDisplay = document.querySelector('.computer-score');
const playerChoiceDisplay = document.getElementById('playerChoiceDisplay');
const computerChoiceDisplay = document.getElementById('computerChoiceDisplay');

// Get Computer's Random Choice
function getComputerChoice() {
    const choicesArray = Object.keys(choices);
    return choicesArray[Math.floor(Math.random() * choicesArray.length)];
}

// Determine Winner
function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'draw';
    }

    if (
        (userChoice === 'stone' && computerChoice === 'scissor') ||
        (userChoice === 'paper' && computerChoice === 'stone') ||
        (userChoice === 'scissor' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

// Update Result Display
function updateDisplay(userChoice, computerChoice, result) {
    // Update choice displays
    playerChoiceDisplay.textContent = choices[userChoice];
    computerChoiceDisplay.textContent = choices[computerChoice];

    // Remove previous active state
    buttons.forEach(btn => btn.classList.remove('active'));

    // Add active state to selected button
    const selectedBtn = document.querySelector(`[data-choice="${userChoice}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }

    // Update result text and styling
    resultText.className = 'result-text';

    if (result === 'win') {
        userScore++;
        resultText.textContent = '🎉 YOU WIN! 🎉';
        resultText.classList.add('win');
    } else if (result === 'lose') {
        computerScore++;
        resultText.textContent = '❌ YOU LOSE! ❌';
        resultText.classList.add('lose');
    } else {
        resultText.textContent = '🤝 IT\'S A DRAW! 🤝';
        resultText.classList.add('draw');
    }

    // Update scores
    userScoreDisplay.textContent = userScore;
    computerScoreDisplay.textContent = computerScore;
}

// Play Game
function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(userChoice, computerChoice);
    updateDisplay(userChoice, computerChoice, result);
}

// Reset Game
function resetGame() {
    userScore = 0;
    computerScore = 0;
    userScoreDisplay.textContent = '0';
    computerScoreDisplay.textContent = '0';
    playerChoiceDisplay.textContent = '-';
    computerChoiceDisplay.textContent = '-';
    resultText.textContent = 'Let\'s Play!';
    resultText.className = 'result-text';
    buttons.forEach(btn => btn.classList.remove('active'));
}

// Event Listeners for Game Buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const userChoice = button.getAttribute('data-choice');
        playGame(userChoice);
    });
});

// Event Listener for Reset Button
resetBtn.addEventListener('click', resetGame);

// Initialize
playerChoiceDisplay.textContent = '-';
computerChoiceDisplay.textContent = '-';