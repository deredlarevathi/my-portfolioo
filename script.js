/* BUTTON MESSAGE */
function showMessage() {
    document.getElementById("msg").innerText =
        "Thanks for visiting my portfolio!";
}

/* SCROLL ANIMATION */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (top < screenHeight - 100) {
            sec.classList.add("show");
        }
    });
});

/* TYPING EFFECT */
const text = "Deredla Revathi";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 100);
    }
}

document.querySelector(".typing").innerHTML = "";
typingEffect();