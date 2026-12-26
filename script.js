
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const period = hours >= 12 ? "PM" : "AM";

    let displayHours = hours % 12 || 12;

    document.getElementById("clock").textContent =
        `${String(displayHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    document.getElementById("period").textContent = period;

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    // Analog Clock Rotation

    const hourDegree = (hours % 12) * 30 + minutes * 0.5;
    const minuteDegree = minutes * 6 + seconds * 0.1;
    const secondDegree = seconds * 6;

    document.getElementById("hour-hand").style.transform =
        `rotate(${hourDegree}deg)`;

    document.getElementById("minute-hand").style.transform =
        `rotate(${minuteDegree}deg)`;

    document.getElementById("second-hand").style.transform =
        `rotate(${secondDegree}deg)`;
}

updateClock();

setInterval(updateClock, 1000);


// Drag and Drop Digital Clock

const digitalClock = document.querySelector(".clock-container");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

digitalClock.addEventListener("pointerdown", function(e) {

    isDragging = true;

    const rect = digitalClock.getBoundingClientRect();

    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    digitalClock.style.transform = "none";

    digitalClock.style.left = rect.left + "px";
    digitalClock.style.top = rect.top + "px";

    digitalClock.setPointerCapture(e.pointerId);
});

digitalClock.addEventListener("pointermove", function(e) {

    if (!isDragging) return;

    const maxX = window.innerWidth - digitalClock.offsetWidth;
    const maxY = window.innerHeight - digitalClock.offsetHeight;

    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    digitalClock.style.left = x + "px";
    digitalClock.style.top = y + "px";
});

digitalClock.addEventListener("pointerup", function() {
    isDragging = false;
});

digitalClock.addEventListener("pointercancel", function() {
    isDragging = false;
});
