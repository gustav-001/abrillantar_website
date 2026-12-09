// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Gallery lightbox
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.gallery a').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    boxImg.src = link.href;
    boxImg.alt = link.querySelector('img').alt;
    box.hidden = false;
  });
});
const closeBox = () => { box.hidden = true; boxImg.src = ''; };
box.addEventListener('click', (e) => { if (e.target !== boxImg) closeBox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) closeBox(); });

// Dark mode button (the starting theme is set by the script in <head>)
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const syncThemeBtn = () => themeBtn.setAttribute('aria-pressed', root.dataset.theme === 'dark');
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncThemeBtn();
});
// Follow the device setting while the visitor hasn't picked a theme
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (err) {}
  if (!saved) { root.dataset.theme = e.matches ? 'dark' : 'light'; syncThemeBtn(); }
});
syncThemeBtn();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
