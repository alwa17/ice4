const clickBtn = document.getElementById('clickBtn');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('startBtn');

let score = 0;
let timeLeft = 10;
let gameActive = false;
let timer;

startBtn.addEventListener('click', startGame);
clickBtn.addEventListener('click', handleClick);

function startGame() {
  score = 0;
  timeLeft = 10;
  gameActive = true;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.style.display = 'none';
  clickBtn.style.display = 'block';
  moveButton();

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function handleClick() {
  if (!gameActive) return;
  score++;
  scoreDisplay.textContent = score;
  moveButton();
}

function moveButton() {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);
  clickBtn.style.left = `${x}px`;
  clickBtn.style.top = `${y}px`;
}

function endGame() {
  gameActive = false;
  clearInterval(timer);
  clickBtn.style.display = 'none';
  startBtn.style.display = 'block';
  alert(`⏰ Time's up! Your score is ${score}`);
}
