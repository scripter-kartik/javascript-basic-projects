const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const displayTime = document.getElementById('time');

let seconds = 0;
let running = false;
let interval;

function updateTimer(){
    let hours = Math.floor(seconds/3600);
    let minutes = Math.floor((seconds%3600)/60);
    let displaySeconds = seconds%60;
    displayTime.textContent = `${formatTime(hours)}: ${formatTime(minutes)}: ${formatTime(displaySeconds)}`
}

function formatTime(time){
    return time < 10 ? `0${time}` : time;
}

startBtn.addEventListener('click', function(){
    if (!running){
        interval = setInterval(function() {
            seconds++;
            updateTimer();
        },1000);
        running = true;
    }
});

stopBtn.addEventListener('click', function() {
    clearInterval(interval);
    running = false;
});

resetBtn.addEventListener('click', function() {
    clearInterval(interval);
    running = false;
    seconds = 0;
    updateTimer();
});