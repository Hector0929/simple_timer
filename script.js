const timeDisplay = document.getElementById('time-display');
const progressCircle = document.getElementById('progress-circle');
const playPauseButton = document.getElementById('play-pause-button');
const playPauseIcon = document.getElementById('play-pause-icon');
const resetButton = document.getElementById('reset-button');
const stopButton = document.getElementById('stop-button');
const timeOptions = document.getElementById('time-options');
const darkModeToggle = document.getElementById('dark-mode-toggle');

const CIRCLE_CIRCUMFERENCE = 283;

let timeLeft;
let totalTime;
let timerInterval;
let isRunning = false;

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}

function updateDisplay() {
    timeDisplay.textContent = formatTime(timeLeft);
    const progress = (timeLeft / totalTime);
    const dashoffset = CIRCLE_CIRCUMFERENCE * (1 - progress);
    progressCircle.style.strokeDashoffset = dashoffset;
}

function startTimer() {
    isRunning = true;
    playPauseIcon.textContent = 'pause';
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            isRunning = false;
            playPauseIcon.textContent = 'play_arrow';
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    playPauseIcon.textContent = 'play_arrow';
    clearInterval(timerInterval);
}

function stopTimer() {
    pauseTimer();
    timeLeft = totalTime;
    updateDisplay();
}

function resetTimer() {
    stopTimer();
    startTimer();
}

function setTime(seconds) {
    if (isRunning) {
        stopTimer();
    }
    totalTime = seconds;
    timeLeft = seconds;
    updateDisplay();
}

playPauseButton.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);

timeOptions.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const newTime = parseInt(e.target.dataset.time);
        setTime(newTime);
        // Update active button style
        const buttons = timeOptions.querySelectorAll('button');
        buttons.forEach(button => {
            button.classList.remove('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/30');
            button.classList.add('bg-white/50', 'dark:bg-slate-800/50', 'text-slate-600', 'dark:text-slate-300');
        });
        e.target.classList.add('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/30');
        e.target.classList.remove('bg-white/50', 'dark:bg-slate-800/50', 'text-slate-600', 'dark:text-slate-300');
    }
});

darkModeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const icon = darkModeToggle.querySelector('span');
    if (document.documentElement.classList.contains('dark')) {
        icon.textContent = 'light_mode';
    } else {
        icon.textContent = 'dark_mode';
    }
});


// Set initial time
setTime(1500);