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

// Squeegee on the hero: --wipe goes from 0 to 1 over the first 60% of the hero's height
const hero = document.querySelector('.hero');
if (hero) {
  let queued = false;
  const updateWipe = () => {
    queued = false;
    const p = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.6), 0), 1);
    hero.style.setProperty('--wipe', p.toFixed(4));
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateWipe); }
  }, { passive: true });
  window.addEventListener('resize', updateWipe);
  updateWipe();

  // Soap bubbles and water drops. A fixed seed puts them in the same places on every visit.
  let seed = 7;
  const rand = (min, max) => {
    seed = (seed * 16807) % 2147483647;
    return min + (seed / 2147483647) * (max - min);
  };
  const add = (parent, cls, x, y, w, h, extra = '') => {
    const el = document.createElement('span');
    el.className = cls;
    el.style.cssText = `left:${x}%;top:${y};width:${w}px;height:${h}px;${extra}`;
    parent.appendChild(el);
  };
  const dirt = hero.querySelector('.wipe-dirt');
  const foam = hero.querySelector('.wipe-foam');
  if (dirt && foam) {
    // clusters of bubbles where the soap patches are, plus a few strays
    const patches = [[18, 30], [62, 22], [82, 64], [38, 78], [50, 48], [92, 18], [8, 88]];
    patches.forEach(([px, py]) => {
      for (let i = 0, n = Math.round(rand(6, 10)); i < n; i++) {
        const size = rand(5, 30) * (rand(0, 1) < 0.2 ? 1.5 : 1);
        add(dirt, 'bubble', px + rand(-7, 7), `${py + rand(-8, 8)}%`, size, size,
          `--t:${rand(4, 9).toFixed(1)}s;--d:-${rand(0, 8).toFixed(1)}s;--dx:${rand(-3, 3).toFixed(1)}px;--dy:${rand(-6, -2).toFixed(1)}px`);
      }
    });
    for (let i = 0; i < 10; i++) {
      const size = rand(4, 14);
      add(dirt, 'bubble', rand(0, 100), `${rand(5, 95)}%`, size, size, `--t:${rand(4, 9).toFixed(1)}s;--d:-${rand(0, 8).toFixed(1)}s`);
    }
    // water drops, some with a trail running down
    for (let i = 0; i < 34; i++) {
      const w = rand(5, 15);
      const run = rand(0, 1) < 0.4;
      add(dirt, run ? 'drop run' : 'drop', rand(0, 100), `${rand(6, 96)}%`, w, w * rand(1.05, 1.3), run ? `--trail:${Math.round(rand(20, 90))}px` : '');
    }
    // foam pushed ahead of the rubber, and drips hanging off it
    for (let i = 0; i < 110; i++) {
      const size = rand(4, 13);
      add(foam, 'bubble', rand(0, 100), `${rand(-5, 7).toFixed(1)}px`, size, size);
    }
    for (let i = 0; i < 12; i++) {
      const w = rand(4, 8);
      add(foam, 'drop', rand(0, 100), '0', w, w * rand(1.3, 1.8));
    }
  }
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
