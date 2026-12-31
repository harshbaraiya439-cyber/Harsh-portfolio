/* ============ ENTER PORTFOLIO ============ */
function enterPortfolio() {
  const intro = document.getElementById('intro-screen');
  if (!intro) return;
  intro.classList.add('intro-fadeout');
  setTimeout(() => {
    intro.style.display = 'none';
    if (window.gsap) {
      gsap.from('.hero-text > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' });
      gsap.from('.hero-visual', { scale: 0.8, opacity: 0, duration: 1.1, ease: 'back.out(1.5)', delay: 0.2 });
    }
  }, 900);
}

/* ============ LOADER ============ */
(function loader() {
  const fill = document.getElementById('loader-fill');
  if (!fill) return;
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) { p = 100; clearInterval(iv); }
    fill.style.width = p + '%';
  }, 140);
})();

/* ============ CUSTOM CURSOR ============ */
(function cursor() {
  if (window.matchMedia('(max-width: 900px)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const glow = document.querySelector('.cursor-glow');
  if (!dot) return;
  let mx = 0, my = 0, rx = 0, ry = 0, gx = 0, gy = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });
  (function loop() {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    gx += (mx - gx) * 0.08; gy += (my - gy) * 0.08;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    glow.style.left = gx + 'px'; glow.style.top = gy + 'px';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    if (e.target.closest('a, button, .glass-panel, .magnetic-btn, .skill-card, .skill-tab'))
      document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('a, button, .glass-panel, .magnetic-btn, .skill-card, .skill-tab'))
      document.body.classList.remove('cursor-hover');
  });
})();

/* ============ MOBILE MENU ============ */
(function mobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();

/* ============ SCROLL PROGRESS + NAV SHRINK (single listener) ============ */
(function scrollEffects() {
  const bar = document.getElementById('scroll-progress');
  const nav = document.getElementById('main-nav');
  let ticking = false;
  function update() {
    const y = window.scrollY;
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (y / max) * 100 + '%';
    }
    if (nav) nav.classList.toggle('shrink', y > 60);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
})();

/* ============ TILT ============ */
function applyTilt(el, max = 6) {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y - r.height/2) / (r.height/2)) * -max;
    const ry = ((x - r.width/2) / (r.width/2)) * max;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    el.style.setProperty('--mx', x + 'px');
    el.style.setProperty('--my', y + 'px');
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  });
}
document.querySelectorAll('.glass-panel, .glass-card, .project-card, .skill-card').forEach(el => applyTilt(el, 4));

/* ============ PROFILE 3D ============ */
(function profile3D() {
  const frame = document.querySelector('.profile-frame');
  if (!frame) return;
  const wrap = frame.parentElement;
  wrap.addEventListener('mousemove', e => {
    const r = wrap.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    frame.style.transform = `perspective(1200px) rotateX(${(-y/r.height)*18}deg) rotateY(${(x/r.width)*18}deg) scale(1.03)`;
  });
  wrap.addEventListener('mouseleave', () => {
    frame.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale(1)';
  });
})();

/* ============ MAGNETIC BUTTONS ============ */
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    btn.style.transform = `translate(${(x - r.width/2)*0.2}px, ${(y - r.height/2)*0.2}px) scale(1.03)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = 'translate(0,0) scale(1)');
});

/* ============ SKILLS ============ */
(function skills() {
  const grid = document.getElementById('skills-grid-redesign');
  if (!grid) return;

  const data = [
    { name: 'C++',             pct: 85, cat: 'dev',      level: 'Advanced',     icon: 'fa-code',                color: '#e6b980' },
    { name: 'Python',          pct: 90, cat: 'dev',      level: 'Expert',       icon: 'fa-python',              color: '#7dd3fc' },
    { name: 'HTML / CSS',      pct: 80, cat: 'dev',      level: 'Advanced',     icon: 'fa-html5',               color: '#e6b980' },
    { name: 'JavaScript',      pct: 75, cat: 'dev',      level: 'Intermediate', icon: 'fa-js',                  color: '#7dd3fc' },
    { name: 'MySQL',           pct: 75, cat: 'dev',      level: 'Intermediate', icon: 'fa-database',            color: '#e6b980' },
    { name: 'Video Editing',   pct: 95, cat: 'creative', level: 'Pro',          icon: 'fa-film',                color: '#e6b980' },
    { name: 'Reels & Shorts',  pct: 92, cat: 'creative', level: 'Pro',          icon: 'fa-mobile-screen',       color: '#7dd3fc' },
    { name: 'Color Grading',   pct: 88, cat: 'creative', level: 'Expert',       icon: 'fa-palette',             color: '#e6b980' },
    { name: 'Motion Graphics', pct: 78, cat: 'creative', level: 'Advanced',     icon: 'fa-wand-magic-sparkles', color: '#7dd3fc' },
    { name: 'Sound Design',    pct: 72, cat: 'creative', level: 'Intermediate', icon: 'fa-music',               color: '#e6b980' },
    { name: 'Git & GitHub',    pct: 85, cat: 'tools',    level: 'Advanced',     icon: 'fa-github',              color: '#e6b980' },
    { name: 'VS Code',         pct: 92, cat: 'tools',    level: 'Expert',       icon: 'fa-code',                color: '#7dd3fc' },
    { name: 'Premiere Pro',    pct: 90, cat: 'tools',    level: 'Expert',       icon: 'fa-video',               color: '#e6b980' },
    { name: 'AI Tools',        pct: 88, cat: 'tools',    level: 'Advanced',     icon: 'fa-robot',               color: '#7dd3fc' },
    { name: 'Robotics Basics', pct: 70, cat: 'tools',    level: 'Learning',     icon: 'fa-microchip',           color: '#e6b980' },
    { name: 'Automation',      pct: 82, cat: 'tools',    level: 'Advanced',     icon: 'fa-gears',               color: '#7dd3fc' }
  ];

  data.forEach(s => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.dataset.cat = s.cat;
    card.style.setProperty('--accent', s.color);
    card.innerHTML = `
      <div class="skill-icon"><i class="fas ${s.icon}"></i></div>
      <div class="skill-body">
        <div class="skill-head">
          <span class="skill-name">${s.name}</span>
          <span class="skill-level-badge">${s.level}</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" data-pct="${s.pct}"></div>
        </div>
        <div class="skill-meta">
          <span>${s.cat === 'dev' ? 'Development' : s.cat === 'creative' ? 'Creative' : 'Toolset'}</span>
          <span class="skill-pct">${s.pct}%</span>
        </div>
      </div>`;
    grid.appendChild(card);

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Filter tabs
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-card');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('hidden-card', !show);
        if (show) {
          const bar = c.querySelector('.skill-bar-fill');
          const pct = bar.dataset.pct;
          bar.style.width = '0%';
          setTimeout(() => { bar.style.width = pct + '%'; }, 50);
        }
      });
    });
  });

  // Animate bars on reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.pct + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-bar-fill').forEach(bar => observer.observe(bar));
})();

/* ============ REVEAL ON SCROLL ============ */
(function reveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => observer.observe(el));
})();

/* ============ SMOOTH SCROLL (nav links) ============ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#' || href === '#hero') {
      if (href === '#hero') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

/* ============ HERO SHAPES PARALLAX ============ */
(function parallaxShapes() {
  const shapes = document.querySelectorAll('.shape-3d');
  if (!shapes.length) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        shapes.forEach((s, i) => {
          s.style.transform = `translateY(${y * (0.08 + i * 0.04)}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ============ GLITCH (hover-based, already CSS) — nothing extra needed ============ */
