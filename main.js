const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const typedText = document.querySelector('#typedText');
const commands = ['whoami', 'cat skills.txt', 'echo "stay curious"'];
let commandIndex = 0;
if (typedText) {
  window.setInterval(() => {
    commandIndex = (commandIndex + 1) % commands.length;
    typedText.textContent = commands[commandIndex];
  }, 2600);
}
