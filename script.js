// Set the countdown end date (example: 1 minute from now)
let endDate = new Date();
endDate.setMinutes(endDate.getMinutes() + 1);

function updateTimer() {
    let now = new Date();
    let diff = endDate - now;

    if (diff <= 0) {
        document.getElementById("timer").textContent = "Time’s up!";
        clearInterval(timerInterval);
        return;
    }

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((diff / (1000 * 60)) % 60);
    let seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days.toString().padStart(2, "0");
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

let timerInterval = setInterval(updateTimer, 1000);
updateTimer(); // initial call
