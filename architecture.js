/* ═══════════════════════════════════════════════════════════
   ARCHITECTURE.JS — Interactive SEM Architecture Diagram
   ═══════════════════════════════════════════════════════════ */

(function initArchitecture() {
  'use strict';

  // ── LAYER TOOLTIPS ────────────────────────────────────
  const layerDetails = {
    layer1: {
      name: 'Environmental State Encoder',
      detail: 'Transforms raw task signals, sensor readings, and performance feedback into structured embeddings. Physics-aware encoding includes geometric constraints, energy budgets, and material properties.',
      color: '#4dc8ff',
    },
    layer2: {
      name: 'DGM Cognitive Core',
      detail: 'The self-modification engine. A foundation language model generates candidate modifications to the agent\'s own codebase. Operates in open-ended mode, maintaining an archive for second-order self-improvement.',
      color: '#7aa2f7',
    },
    layer3: {
      name: 'AE Evaluator',
      detail: 'Computes instantaneous AE(t) = dC(t)/dt by running the modified agent on benchmarks. Modifications producing positive AE are accepted and deployed.',
      color: '#4dc8ff',
    },
    layer4: {
      name: 'Agent Archive',
      detail: 'All generated variants — successful and unsuccessful — stored with performance metadata. Enables open-ended exploration and population diversity for second-order self-improvement.',
      color: '#9ece6a',
    },
    layer5: {
      name: 'Physical Substrate (MSRR)',
      detail: 'For embodied implementations, issues morphological directives to Modular Self-Reconfiguring Robotics systems. Directives are evaluated for physical feasibility before execution.',
      color: '#bb9af7',
    },
    layer6: {
      name: 'Safety Monitor',
      detail: 'Enforces resource constraints (Cmax hard bound), alignment constraints (objective function integrity), and stability constraints from the AE theorem. Embedded inside the loop, not external.',
      color: '#22c55e',
    },
  };

  // ── LAYER CLICK INTERACTION ───────────────────────────
  document.querySelectorAll('.layer-item').forEach(el => {
    el.addEventListener('click', () => {
      // Toggle active
      document.querySelectorAll('.layer-item').forEach(l => l.classList.remove('active'));
      el.classList.add('active');

      // Update detail panel
      const layerId = el.dataset.layer;
      const detail = layerDetails[layerId];
      if (detail) {
        const panel = document.getElementById('layer-detail');
        if (panel) {
          panel.innerHTML = `
            <div class="detail-label" style="color:${detail.color}">
              ${el.querySelector('.layer-num')?.textContent || ''}
            </div>
            <div class="detail-name">${detail.name}</div>
            <p class="detail-text">${detail.detail}</p>
          `;
          panel.style.borderLeftColor = detail.color;
        }
      }
    });
  });

  // ── SVG ARCHITECTURE ANIMATION ─────────────────────────
  function initSVGAnimation() {
    const svg = document.querySelector('.arch-svg');
    if (!svg) return;

    // Animate data flow arrows
    const arrows = svg.querySelectorAll('.flow-arrow');
    arrows.forEach((arrow, i) => {
      arrow.style.animation = `dash-flow 2s linear ${i * 0.3}s infinite`;
    });

    // Pulse the AE Evaluator node
    const aeNode = svg.querySelector('#ae-node');
    if (aeNode) {
      aeNode.style.animation = 'ae-pulse 2.5s ease infinite';
    }
  }

  // ── LIVE AE COUNTER in DIAGRAM ─────────────────────────
  let aeValue = 0;
  let aeTarget = 4.2;
  let aeDir = 1;

  function updateLiveAE() {
    const el = document.getElementById('live-ae');
    if (!el) return;

    aeValue += aeDir * 0.08;
    if (aeValue >= aeTarget) { aeDir = -1; aeTarget = 1.2 + Math.random() * 2; }
    if (aeValue <= 0.2)      { aeDir =  1; aeTarget = 3 + Math.random() * 3; }

    el.textContent = aeValue.toFixed(2);
    el.style.color = aeValue > 1 ? '#4dc8ff' : '#ef4444';
  }

  setInterval(updateLiveAE, 80);

  // ── LIVE C(T) COUNTER ─────────────────────────────────
  let ctValue = 8.5;
  let ctGrowth = 0.12;

  function updateLiveCt() {
    const el = document.getElementById('live-ct');
    if (!el) return;

    ctGrowth = Math.max(0.02, ctGrowth * 0.99 + (Math.random() - 0.48) * 0.05);
    ctValue += ctGrowth;
    if (ctValue > 320) { ctValue = 8.5; ctGrowth = 0.12; }

    el.textContent = ctValue.toFixed(1);
  }

  setInterval(updateLiveCt, 120);

  // ── MODIFICATION CYCLE ANIMATOR ───────────────────────
  const cycleSteps = [
    { id: 'step-encode', label: 'Encoding State...' },
    { id: 'step-propose', label: 'DGM Proposing Modification...' },
    { id: 'step-safety', label: 'Safety Monitor Check...' },
    { id: 'step-eval', label: 'Evaluating AE...' },
    { id: 'step-accept', label: 'Modification Accepted ✓' },
    { id: 'step-archive', label: 'Archiving Variant...' },
  ];

  let stepIndex = 0;

  function advanceCycleStep() {
    const stepEl = document.getElementById('cycle-step');
    if (!stepEl) return;

    const step = cycleSteps[stepIndex];
    stepEl.style.opacity = '0';
    setTimeout(() => {
      stepEl.textContent = step.label;
      stepEl.style.opacity = '1';
      stepIndex = (stepIndex + 1) % cycleSteps.length;
    }, 300);
  }

  setInterval(advanceCycleStep, 2200);
  advanceCycleStep();

  // ── INIT ──────────────────────────────────────────────
  initSVGAnimation();

})();
