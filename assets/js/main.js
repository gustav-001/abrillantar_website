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

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
