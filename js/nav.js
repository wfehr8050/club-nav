// ==========================================================
// Club Site: nav.js (shared by all three pages)
// Follow the slides. Write your code under each task comment.
// ==========================================================

// ---------- Provided: the phone menu you built in the Spring Hackathon ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});


// P3: Open and close the "More" dropdown


const subToggle = document.querySelector('.sub-toggle');
const submenu = document.querySelector('.submenu');

subToggle.addEventListener('click', () => {
  const isOpen = submenu.classList.toggle('open');
  subToggle.setAttribute('aria-expanded', isOpen);
});
// S1 (stretch): Press Escape to close the menus
subToggle.addEventListener('esc', () => {
  if (submenu.classList.contains('open')) {
    submenu.classList.remove('open');
    subToggle.setAttribute('aria-expanded', false);
  }
});
