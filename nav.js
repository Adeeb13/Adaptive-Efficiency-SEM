/* ═══════════════════════════════════════════════════════════
   NAV.JS — Navigation, Loader, Cursor, Scroll Effects
   ═══════════════════════════════════════════════════════════ */

(function initNav() {
  'use strict';

  // ── LOADER ────────────────────────────────────────────
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('out');
    }, 3000);
  });

  // Fallback if window load takes too long
  setTimeout(() => {
    if (!loader.classList.contains('out')) {
      loader.classList.add('out');
    }
  }, 4500);

  // ── CUSTOM CURSOR ─────────────────────────────────────
  const cursor = document.getElementById('cursor');
  const cursorAura = document.getElementById('cursor-aura');

  let cursorX = -100, cursorY = -100;
  let auraX = -100, auraY = -100;

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    cursor.style.left = cursorX + 'px';
    cursor.style.top  = cursorY + 'px';
  });

  // Aura follows with lag
  function animateCursor() {
    auraX += (cursorX - auraX) * 0.15;
    auraY += (cursorY - auraY) * 0.15;
    cursorAura.style.left = auraX + 'px';
    cursorAura.style.top  = auraY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor states
  document.querySelectorAll('a, button, [data-cursor], .card, .layer-item, .physics-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
      cursor.style.background = 'var(--amber)';
      cursorAura.style.width = '48px';
      cursorAura.style.height = '48px';
      cursorAura.style.borderColor = 'rgba(240,160,32,0.4)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '8px';
      cursor.style.height = '8px';
      cursor.style.background = 'var(--ice)';
      cursorAura.style.width = '32px';
      cursorAura.style.height = '32px';
      cursorAura.style.borderColor = 'rgba(77,200,255,0.3)';
    });
  });

  // ── NAV SCROLL BEHAVIOR ───────────────────────────────
  const nav = document.querySelector('nav');
  const navProgress = document.querySelector('.nav-progress');

  function updateNav() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;

    // Scrolled state
    if (scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Progress bar
    if (navProgress) {
      const pct = Math.min((scrollY / docH) * 100, 100);
      navProgress.style.width = pct + '%';
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
      if (scrollY >= s.offsetTop - 120) current = s.id;
    });

    document.querySelectorAll('.nav-link[data-target]').forEach(link => {
      link.classList.toggle('active', link.dataset.target === current);
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ── NAV LINKS ─────────────────────────────────────────
  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', () => {
      const target = document.getElementById(el.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        document.getElementById('mobile-menu')?.classList.remove('open');
      }
    });
  });

  // ── MOBILE MENU ───────────────────────────────────────
  const toggleBtn = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      // Animate hamburger
      const spans = toggleBtn.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  // ── SCROLL REVEAL ─────────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  // ── SMOOTH LOGO CLICK ─────────────────────────────────
  document.querySelector('.nav-logo')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
