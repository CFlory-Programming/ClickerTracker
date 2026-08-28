const trackerElement = document.querySelector('.tracker');
const scoreDisplay = document.querySelector('#score');
const statusDisplay = document.querySelector('#mode');
const changeDisplay = document.querySelector('#deltaInput');

let currentScore = 0;
const scrollAmount = 10;

function updateScore(changeAmount, actionLabel) {
  currentScore += changeAmount;
  scoreDisplay.textContent = currentScore;
  changeDisplay.textContent = `${changeAmount > 0 ? '+' : ''}${changeAmount}  /  ${actionLabel}`;
  trackerElement.classList.toggle('positive', changeAmount > 0 && currentScore !== 0);
  trackerElement.classList.toggle('negative', changeAmount < 0 && currentScore !== 0);
  statusDisplay.textContent = currentScore === 0 ? 'ZERO' : changeAmount > 0 ? 'UPWARD' : 'DOWNWARD';
}

function resetScore() {
  currentScore = 0;
  scoreDisplay.textContent = currentScore;
  changeDisplay.textContent = '0  /  MIDDLE CLICK RESET';
  trackerElement.classList.remove('positive');
  trackerElement.classList.remove('negative');
  statusDisplay.textContent = 'RESET';
}

document.addEventListener('click', () => updateScore(1, 'LEFT CLICK'));

function handleMiddleClick(event) {
  if (event.button !== 1) return;
  event.preventDefault();
  resetScore();
}

document.addEventListener('mousedown', handleMiddleClick);
document.addEventListener('auxclick', handleMiddleClick);

document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  updateScore(-1, 'RIGHT CLICK');
});

document.addEventListener('wheel', (event) => {
  event.preventDefault();
  updateScore(event.deltaY < 0 ? scrollAmount : -scrollAmount, event.deltaY < 0 ? 'SCROLL UP' : 'SCROLL DOWN');
}, { passive: false });