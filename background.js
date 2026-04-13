/* ═══════════════════════════════════════════════════════════
   BACKGROUND.JS — Neural Particle Field + Canvas Animation
   Self-Evolving Machine Research Website
   ═══════════════════════════════════════════════════════════ */

(function initBackground() {
  'use strict';

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], connections = [];
  let mouse = { x: -9999, y: -9999 };
  let frame = 0;

  // ── CONFIG ─────────────────────────────────────────────
  const CONFIG = {
    particleCount: 80,
    connectionDist: 140,
    particleSpeed: 0.25,
    mouseRadius: 120,
    colorPrimary: [77, 200, 255],      // ice
    colorSecondary: [240, 160, 32],    // amber
    colorTertiary: [124, 58, 237],     // purple
  };

  // ── PARTICLE CLASS ─────────────────────────────────────
  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * CONFIG.particleSpeed;
      this.vy = (Math.random() - 0.5) * CONFIG.particleSpeed;
      this.r = 0.5 + Math.random() * 1.5;
      this.alpha = 0.2 + Math.random() * 0.5;
      this.phase = Math.random() * Math.PI * 2;
      this.speed = 0.008 + Math.random() * 0.012;

      // Assign to one of three color groups
      const g = Math.random();
      if (g < 0.6)       this.color = CONFIG.colorPrimary;
      else if (g < 0.85) this.color = CONFIG.colorSecondary;
      else               this.color = CONFIG.colorTertiary;
    }

    update() {
      this.phase += this.speed;

      // Gentle drift
      this.x += this.vx;
      this.y += this.vy;

      // Mouse repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONFIG.mouseRadius) {
        const force = (CONFIG.mouseRadius - dist) / CONFIG.mouseRadius;
        this.x += (dx / dist) * force * 1.5;
        this.y += (dy / dist) * force * 1.5;
      }

      // Wrap edges
      if (this.x < -10) this.x = W + 10;
      if (this.x > W + 10) this.x = -10;
      if (this.y < -10) this.y = H + 10;
      if (this.y > H + 10) this.y = -10;
    }

    draw() {
      const a = this.alpha * (0.6 + 0.4 * Math.sin(this.phase));
      const [r, g, b] = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.fill();
    }
  }

  // ── SETUP ──────────────────────────────────────────────
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;

    // Rebuild particles on resize
    particles = [];
    const count = Math.min(CONFIG.particleCount, Math.floor((W * H) / 14000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  // ── DRAW CONNECTIONS ──────────────────────────────────
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectionDist) {
          const alpha = (1 - dist / CONFIG.connectionDist) * 0.12;

          // Gradient line between the two particle colors
          const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          const [r1, g1, b1] = p1.color;
          const [r2, g2, b2] = p2.color;
          grad.addColorStop(0, `rgba(${r1},${g1},${b1},${alpha})`);
          grad.addColorStop(1, `rgba(${r2},${g2},${b2},${alpha})`);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  // ── DRAW FLOATING EQUATIONS ───────────────────────────
  const floatingTexts = [
    { text: 'AE(t) = dC(t)/dt', x: 0.12, y: 0.18, drift: 0 },
    { text: 'λeff > σ²/2', x: 0.78, y: 0.24, drift: 1.5 },
    { text: 'K(Aₜ)', x: 0.88, y: 0.72, drift: 3 },
    { text: 'Landauer', x: 0.08, y: 0.76, drift: 2.1 },
    { text: 'Prigogine', x: 0.45, y: 0.88, drift: 4.2 },
    { text: '∇C(t) > 0', x: 0.62, y: 0.12, drift: 5 },
  ];

  function drawFloatingText() {
    floatingTexts.forEach(ft => {
      const t = frame * 0.004 + ft.drift;
      const yOffset = Math.sin(t) * 8;
      const alpha = 0.04 + 0.02 * Math.sin(t * 0.7);

      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(77,200,255,${alpha})`;
      ctx.fillText(ft.text, ft.x * W, ft.y * H + yOffset);
    });
  }

  // ── MAIN LOOP ─────────────────────────────────────────
  function animate() {
    requestAnimationFrame(animate);
    frame++;

    ctx.clearRect(0, 0, W, H);

    // Draw connections first (behind particles)
    drawConnections();

    // Draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Floating equations (very subtle)
    drawFloatingText();
  }

  // ── EVENTS ────────────────────────────────────────────
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  // ── INIT ──────────────────────────────────────────────
  resize();
  animate();

})();
