
// Typing animation
const words = ["Web Developer", "Creative Thinker",
               "Content Writer", "Tech Enthusiast"];

let i = 0;

function typeText() {
    document.getElementById("typing").textContent = words[i];
    i = (i + 1) % words.length;
}

setInterval(typeText, 1800);

// Greeting button
function greet() {
    document.getElementById("greeting").textContent =
        "Thank you for visiting my portfolio! Keep learning and growing.";
}

// Dark and light mode
document.getElementById("theme").onclick = function() {
    document.body.classList.toggle("light");

    this.textContent = document.body.classList.contains("light")
        ? "🌙" : "☀️";
};
