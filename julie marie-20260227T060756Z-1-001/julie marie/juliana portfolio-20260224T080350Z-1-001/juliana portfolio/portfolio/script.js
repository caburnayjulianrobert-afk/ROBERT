// ========== Theme Toggle ==========
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});

// ========== Typing Text Effect ==========
const phrases = ["Web Developer", "AI Enthusiast", "Problem Solver"];
let typeEl = document.getElementById("typing");
let index = 0, char = 0;

function typeWriter() {
    if(char < phrases[index].length) {
        typeEl.textContent += phrases[index].charAt(char);
        char++;
        setTimeout(typeWriter, 120);
    } else {
        setTimeout(() => {
            typeEl.textContent = "";
            char = 0;
            index = (index + 1) % phrases.length;
            typeWriter();
        }, 1500);
    }
}
typeWriter();