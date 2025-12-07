let startTime;
let timerInterval;
let passedTime;

function startStopwatch() {
    startTime = Date.now();

    timerInterval = setInterval(updateDisplay, 250); // Update every 1/4 second
}

function updateDisplay() {
    const elapsedTime = (Date.now() - startTime);

    // get rounded values
    const displaySeconds = Math.round(elapsedTime / 1000);
    const seconds = Math.round(elapsedTime / 250) * 250;

    document.getElementById("stopwatch").textContent = displaySeconds + "s";
    document.getElementById("internalStopwatchTime").setAttribute("value", seconds);
}

function stopStopwatch() {
    clearInterval(timerInterval);
}