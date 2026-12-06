
// NEON//BYTE — Main JavaScript

// Année automatique dans le footer
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// Petit texte animé dans le terminal
const typedText = document.getElementById("typedText");

if (typedText) {
  const messages = [
    "whoami",
    "hello_world",
    "loading_creativity...",
    "access_granted ♥"
  ];

  let messageIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentMessage = messages[messageIndex];

    if (deleting) {
      characterIndex--;
    } else {
      characterIndex++;
    }

    typedText.textContent = currentMessage.slice(0, characterIndex);

    let delay = deleting ? 45 : 85;

    if (!deleting && characterIndex === currentMessage.length) {
      deleting = true;
      delay = 1300;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      messageIndex = (messageIndex + 1) % messages.length;
      delay = 350;
    }

    window.setTimeout(typeEffect, delay);
  }

  typeEffect();
}
