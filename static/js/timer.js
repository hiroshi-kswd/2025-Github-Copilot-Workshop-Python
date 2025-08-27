
let timer;
let timeLeft = 25 * 60;
let isRunning = false;
const totalTime = 25 * 60;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const statusDisplay = document.getElementById('status');
const progressCircle = document.getElementById('progress-circle');

function updateDisplay() {
    const min = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const sec = String(timeLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${min}:${sec}`;
    updateCircle();
}

function updateCircle() {
    const percent = (totalTime - timeLeft) / totalTime;
    const circleLength = 2 * Math.PI * 75; // r=75
    progressCircle.setAttribute('stroke-dasharray', circleLength);
    progressCircle.setAttribute('stroke-dashoffset', circleLength * (1 - percent));
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            statusDisplay.textContent = '終了！';
        }
    }, 1000);
    statusDisplay.textContent = '作業中';
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = totalTime;
    isRunning = false;
    updateDisplay();
    statusDisplay.textContent = '作業中';
}

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

updateDisplay();
