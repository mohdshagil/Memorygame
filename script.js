const gameBoard = document.getElementById('gameBoard');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const splashScreen = document.getElementById('splashScreen');
const mainMenuScreen = document.getElementById('mainMenuScreen');
const difficultyScreen = document.getElementById('difficultyScreen');
const gameScreen = document.getElementById('gameScreen');
const quizScreen = document.getElementById('quizScreen');
const winScreen = document.getElementById('winScreen');
const loseScreen = document.getElementById('loseScreen');
const settingsScreen = document.getElementById('settingsScreen');
const winResult = document.getElementById('winResult');
const loseResult = document.getElementById('loseResult');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');

let cards = [];
let flippedCards = [];
let moves = 5;
let gridSize = 4;
let timer;
let timeLeft = 10;

const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const quizzes = [
    { question: "What is 5 + 3?", options: ["6", "7", "8", "9"], answer: "8" },
    { question: "Capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: "Paris" },
    { question: "Color of the sky?", options: ["Red", "Blue", "Green", "Yellow"], answer: "Blue" },
    { question: "What is 10 × 2?", options: ["18", "20", "22", "24"], answer: "20" },
    { question: "Largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
    { question: "What is 15 - 7?", options: ["6", "7", "8", "9"], answer: "8" },
    { question: "Fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Greyhound"], answer: "Cheetah" },
    { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
    { question: "Planet with rings?", options: ["Mars", "Jupiter", "Saturn", "Uranus"], answer: "Saturn" },
    { question: "What is 100 ÷ 5?", options: ["18", "20", "22", "25"], answer: "20" },
    { question: "Capital of Japan?", options: ["Tokyo", "Osaka", "Kyoto", "Hiroshima"], answer: "Tokyo" },
    { question: "What is 9 - 4?", options: ["3", "4", "5", "6"], answer: "5" },
    { question: "Smallest prime number?", options: ["1", "2", "3", "5"], answer: "2" },
    { question: "What is 3 × 4?", options: ["10", "12", "14", "16"], answer: "12" },
    { question: "Longest river?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" }
];

function createBubbles() {
    const bubblesContainer = document.getElementById('bubbles');
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        bubble.style.width = `${Math.random() * 40 + 20}px`;
        bubble.style.height = bubble.style.width;
        bubble.style.left = `${Math.random() * 100}vw`;
        bubble.style.animationDuration = `${Math.random() * 4 + 6}s`;
        bubblesContainer.appendChild(bubble);
    }
}
createBubbles();

function showScreen(screen) {
    [splashScreen, mainMenuScreen, difficultyScreen, gameScreen, quizScreen, winScreen, loseScreen, settingsScreen]
        .forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
}

function showMainMenu() {
    showScreen(mainMenuScreen);
}

function showDifficulty() {
    showScreen(difficultyScreen);
}

function showSettings() {
    showScreen(settingsScreen);
}

function setGridSize(size) {
    gridSize = size;
    moves = size === 3 ? 6 : size === 4 ? 8 : 10;
    alert(`Grid set to ${size}x${size}!`);
}

function createBoard() {
    const totalCards = gridSize * gridSize;
    const pairCount = Math.floor(totalCards / 2);
    let gameAlphabets = alphabets.slice(0, pairCount).flatMap(letter => [letter, letter]);

    if (totalCards % 2 !== 0) {
        gameAlphabets.push(alphabets[pairCount]);
    }

    gameAlphabets.sort(() => Math.random() - 0.5);

    gameBoard.style.gridTemplateColumns = `repeat(${gridSize}, 80px)`;
    gameBoard.style.gridTemplateRows = `repeat(${gridSize}, 80px)`;
    gameBoard.innerHTML = '';
    cards = [];

    for (let i = 0; i < totalCards; i++) {
        const letter = gameAlphabets[i];
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.letter = letter;

        const front = document.createElement('div');
        front.classList.add('card-face', 'card-front');
        front.textContent = letter;

        const back = document.createElement('div');
        back.classList.add('card-face', 'card-back');

        card.appendChild(front);
        card.appendChild(back);
        card.addEventListener('click', flipCard);

        gameBoard.appendChild(card);
        cards.push(card);
    }
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 10;
    timerDisplay.textContent = `Time: ${timeLeft}s ⏱️`;
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time: ${timeLeft}s ⏱️`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            moves--;
            updateScore();
            flippedCards.forEach(card => card.classList.remove('flipped'));
            flippedCards = [];
            checkGameOver();
            if (moves > 0) startTimer();
        }
    }, 1000);
}

function flipCard() {
    if (moves <= 0 || flippedCards.length >= 2 || this.classList.contains('flipped')) return;
    
    if (flippedCards.length === 0) startTimer();
    
    this.classList.add('flipped');
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        moves--;
        checkMatch();
        updateScore();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.letter === card2.dataset.letter) {
        clearInterval(timer);
        flippedCards = [];
        card1.removeEventListener('click', flipCard);
        card2.removeEventListener('click', flipCard);
        winResult.textContent = `You matched a pair with ${moves} moves left!`;
        showScreen(winScreen);
    } else {
        setTimeout(() => {
            clearInterval(timer);
            flippedCards.forEach(card => card.classList.remove('flipped'));
            flippedCards = [];
            checkGameOver();
            if (moves > 0) startTimer();
        }, 1000);
    }
}

function updateScore() {
    scoreDisplay.textContent = `Moves: ${moves}`;
}

function startGame() {
    showScreen(gameScreen);
    resetGame();
}

function restartGame() {
    resetGame();
}

function resetGame() {
    flippedCards = [];
    clearInterval(timer);
    timeLeft = 10;
    timerDisplay.textContent = `Time: ${timeLeft}s ⏱️`;
    updateScore();
    createBoard();
}

function checkGameOver() {
    if (moves <= 0) {
        clearInterval(timer);
        showScreen(quizScreen);
        showQuiz();
    }
}

function showQuiz() {
    if (!quizQuestion || !quizOptions) {
        console.error("Quiz elements not found!");
        return;
    }
    const quiz = quizzes[Math.floor(Math.random() * quizzes.length)];
    quizQuestion.textContent = quiz.question;
    quizQuestion.style.display = 'block';
    quizOptions.innerHTML = '';

    quiz.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('btn');
        button.textContent = option;
        button.onclick = () => checkQuizAnswer(option, quiz.answer);
        quizOptions.appendChild(button);
    });
}

function checkQuizAnswer(selected, correct) {
    if (selected === correct) {
        moves += 2;
        alert('Correct! +2 moves!');
        showScreen(gameScreen);
        updateScore();
        startTimer();
    } else {
        loseResult.textContent = `Wrong answer! Game Over.`;
        showScreen(loseScreen);
    }
}

document.getElementById('themeSelect').addEventListener('change', (e) => {
    document.body.classList.toggle('dark', e.target.value === 'dark');
    document.querySelectorAll('.container').forEach(container => {
        container.classList.toggle('dark', e.target.value === 'dark');
    });
});

showScreen(splashScreen);