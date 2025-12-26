
document.addEventListener('DOMContentLoaded', () => {
    // Timer view elements
    const timerViews = document.querySelectorAll('.timer-view');
    const tuneBtn = document.querySelector('header button:last-child');
    let currentView = 0;

    // Timer 1 elements
    const minutesTens = document.getElementById('minutes-tens');
    const minutesOnes = document.getElementById('minutes-ones');
    const secondsTens = document.getElementById('seconds-tens');
    const secondsOnes = document.getElementById('seconds-ones');

    // Timer 2 elements
    const minutesBig = document.getElementById('minutes-big');
    const secondsBig = document.getElementById('seconds-big');

    // Timer 3 elements
    const timeDisplay = document.getElementById('time-display');
    const progressRing = document.getElementById('progress-ring');
    const ringCircumference = 2 * Math.PI * 45;

    // Control elements
    const startStopBtn = document.getElementById('start-stop-btn');
    const resetBtn = document.getElementById('reset-btn');
    const stopBtn = document.getElementById('stop-btn');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const settingsBtn = document.querySelector('header button:first-child');
    const closeSettingsBtn = document.getElementById('close-settings-btn');
    const themeSelectBtn = document.getElementById('theme-select-btn');
    const closeThemeBtn = document.getElementById('close-theme-btn');

    // Screens
    const settingsScreen = document.getElementById('settings-screen');
    const themeScreen = document.getElementById('theme-screen');

    let timer;
    let defaultSeconds = 1500;
    let totalSeconds = defaultSeconds;
    let isRunning = false;

    function updateDisplay() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        // Update timer 1
        minutesTens.textContent = Math.floor(minutes / 10);
        minutesOnes.textContent = minutes % 10;
        secondsTens.textContent = Math.floor(seconds / 10);
        secondsOnes.textContent = seconds % 10;

        // Update timer 2
        minutesBig.textContent = String(minutes).padStart(2, '0');
        secondsBig.textContent = String(seconds).padStart(2, '0');

        // Update timer 3
        timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        const progress = (totalSeconds / defaultSeconds) * ringCircumference;
        progressRing.style.strokeDashoffset = ringCircumference - progress;
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        startStopBtn.querySelector('span').textContent = 'pause';
        timer = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateDisplay();
            } else {
                clearInterval(timer);
                isRunning = false;
                startStopBtn.querySelector('span').textContent = 'play_arrow';
            }
        }, 1000);
    }

    function stopTimer() {
        isRunning = false;
        clearInterval(timer);
        startStopBtn.querySelector('span').textContent = 'play_arrow';
    }

    function resetTimer() {
        stopTimer();
        totalSeconds = defaultSeconds;
        updateDisplay();
    }

    function setTime(minutes) {
        defaultSeconds = minutes * 60;
        resetTimer();
    }

    function switchView() {
        timerViews[currentView].classList.add('hidden');
        currentView = (currentView + 1) % timerViews.length;
        timerViews[currentView].classList.remove('hidden');
    }

    function showSettings() {
        settingsScreen.classList.remove('hidden');
    }

    function hideSettings() {
        settingsScreen.classList.add('hidden');
    }

    function showTheme() {
        themeScreen.classList.remove('hidden');
    }

    function hideTheme() {
        themeScreen.classList.add('hidden');
    }

    startStopBtn.addEventListener('click', () => {
        if (isRunning) {
            stopTimer();
        } else {
            startTimer();
        }
    });

    resetBtn.addEventListener('click', resetTimer);
    stopBtn.addEventListener('click', stopTimer);
    tuneBtn.addEventListener('click', switchView);
    settingsBtn.addEventListener('click', showSettings);
    closeSettingsBtn.addEventListener('click', hideSettings);
    themeSelectBtn.addEventListener('click', showTheme);
    closeThemeBtn.addEventListener('click', hideTheme);

    presetBtns.forEach(button => {
        button.addEventListener('click', () => {
            const minutes = button.getAttribute('data-minutes');
            setTime(minutes);
        });
    });

    // Initial display
    updateDisplay();
});
