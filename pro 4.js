// DOM Elements
let form = document.getElementById("colorForm");
let input = document.getElementById("colorInput");
let text = document.getElementById("colorCode");

let interval; // Timer variable

// 🎯 Form Handling
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let color = input.value;
    document.body.style.backgroundColor = color;

    text.innerText = "Current Color: " + color;

    input.value = "";
});

// 🎲 Random Color using Loop
function randomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {  // Loop
        color += letters[Math.floor(Math.random() * 16)];
    }

    document.body.style.backgroundColor = color;
    text.innerText = "Current Color: " + color;
}

// ⏱ Timer Function (Auto Change)
function startAuto() {
    interval = setInterval(randomColor, 2000); // change every 2 sec
}

// ⛔ Stop Timer
function stopAuto() {
    clearInterval(interval);
}