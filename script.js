
const typingText = document.querySelector(".typing-text");

const words = [
    "Web Developer",
    "Laravel Developer",
    "PHP Developer",
    "Full Stack Developer"
    
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    typingText.textContent = deleting
        ? currentWord.substring(0, charIndex--)
        : currentWord.substring(0, charIndex++);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex > currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
