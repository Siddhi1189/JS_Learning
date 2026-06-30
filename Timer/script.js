let time = 10;

const timer = document.querySelector(".time");

const interval = setInterval(() => {
    timer.textContent = time;
    time--;

    if (time < 0) {
        clearInterval(interval);
        timer.textContent = "Time's Up!";
    }
}, 1000);