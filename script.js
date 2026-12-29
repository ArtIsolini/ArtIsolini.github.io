// Menu responsivo e navegação da página.
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const navLinks = [...menu.querySelectorAll('a')];

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

window.matchMedia('(min-width: 681px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

// Indicação da seção atual ao navegar.
const sections = navLinks.map(link => document.querySelector(link.hash)).filter(Boolean);

function highlightSection() {
  const threshold = window.innerHeight * 0.36;
  let current = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section.id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    current = sections.at(-1).id;
  }
  navLinks.forEach(link => {
    const active = link.hash === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

document.querySelector('#year').textContent = new Date().getFullYear();
