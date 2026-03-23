// Initialize Reveal.js
document.addEventListener('DOMContentLoaded', () => {
    Reveal.initialize({
        controls: true,
        progress: true,
        center: true,
        hash: true,
        transition: 'fade',
        backgroundTransition: 'zoom',
        width: 1280,
        height: 720,
        margin: 0.08
    });
});

// Timer State
const timers = {
    logical: {
        defaultTime: 5 * 60, // 5 minutes in seconds
        timeRemaining: 5 * 60,
        intervalId: null,
        isRunning: false,
        elementId: 'logical-timer'
    },
    physical: {
        defaultTime: 18 * 60, // 18 minutes in seconds
        timeRemaining: 18 * 60,
        intervalId: null,
        isRunning: false,
        elementId: 'physical-timer'
    }
};

// Format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Update DOM element
function updateDisplay(type) {
    const el = document.getElementById(timers[type].elementId);
    if (el) {
        el.textContent = formatTime(timers[type].timeRemaining);
    }
}

// Timer tick function
function tick(type) {
    if (timers[type].timeRemaining > 0) {
        timers[type].timeRemaining--;
        updateDisplay(type);
    } else {
        pauseTimer(type);
        // Add a visual flash effect when timer ends
        const el = document.getElementById(timers[type].elementId);
        el.style.color = '#ff0000';
        el.style.textShadow = '0 0 10px #ff0000, 0 0 20px #ff0000';
        
        setTimeout(() => {
            // Restore original neon color class by removing inline styles
            el.style.color = '';
            el.style.textShadow = '';
        }, 1000);
    }
}

// Start or Pause timer
function startTimer(type) {
    if (timers[type].isRunning) {
        pauseTimer(type);
    } else {
        timers[type].isRunning = true;
        timers[type].intervalId = setInterval(() => tick(type), 1000);
    }
}

// Pause timer helper
function pauseTimer(type) {
    if (timers[type].intervalId !== null) {
        clearInterval(timers[type].intervalId);
    }
    timers[type].isRunning = false;
    timers[type].intervalId = null;
}

// Reset timer
function resetTimer(type) {
    pauseTimer(type);
    timers[type].timeRemaining = timers[type].defaultTime;
    
    // Reset any alert styles
    const el = document.getElementById(timers[type].elementId);
    if (el) {
        el.style.color = '';
        el.style.textShadow = '';
    }
    
    updateDisplay(type);
}

// Ensure timers are displayed correctly on initial load
window.addEventListener('load', () => {
    updateDisplay('logical');
    updateDisplay('physical');
});
