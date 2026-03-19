/* ═══════════════════════════════════════════════════════════
   SATYAM KUMAR JHA — PORTFOLIO
   script.js
   ═══════════════════════════════════════════════════════════ */

/* ── CUSTOM CURSOR ──────────────────────────────────────────── */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;  // actual mouse position
let ringX  = 0, ringY  = 0;  // lagging ring position

// Move dot cursor instantly to mouse position
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 6 + 'px';
  cursor.style.top  = mouseY - 6 + 'px';
});

// Animate ring with smooth lag using requestAnimationFrame
function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = ringX - 18 + 'px';
  cursorRing.style.top  = ringY - 18 + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Scale cursor on hover over interactive elements
const interactiveEls = document.querySelectorAll('a, button, .project-card, .skill-tag, .edu-card');
interactiveEls.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2.5)';
    cursorRing.style.transform = 'scale(1.5)';
    cursorRing.style.opacity = '0.8';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    cursorRing.style.transform = 'scale(1)';
    cursorRing.style.opacity = '0.5';
  });
});

/* ── NAV — SCROLL EFFECT ────────────────────────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ── SCROLL REVEAL ──────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger each item slightly based on its position in the NodeList
      const delay = index * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      // Stop observing once revealed
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach((el) => revealObserver.observe(el));

/* ── ACTIVE NAV LINK ────────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
}, {
  threshold: 0.4
});

sections.forEach((section) => sectionObserver.observe(section));

/* ── MARQUEE PAUSE ON HOVER ─────────────────────────────────── */
const marqueeTrack = document.querySelector('.marquee-track');
const marqueeWrap  = document.querySelector('.marquee-wrap');

if (marqueeWrap && marqueeTrack) {
  marqueeWrap.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeWrap.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

/* ── SCROLL LINE ANIMATION TRIGGER ─────────────────────────── */
// The scroll-line in the hero already uses CSS animation with delay,
// but we re-trigger it if needed on slow connections
const scrollLine = document.querySelector('.scroll-line');
if (scrollLine) {
  scrollLine.style.animationPlayState = 'running';
}
