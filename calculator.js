/* ═══════════════════════════════════════════════════════════
   CALCULATOR.JS — Interactive Adaptive Efficiency Calculator
   ═══════════════════════════════════════════════════════════ */

(function initCalculator() {
  'use strict';

  const calcEl = document.getElementById('ae-calculator');
  if (!calcEl) return;

  // ── STATE ─────────────────────────────────────────────
  const state = {
    lambda_cog: 0.05,
    lambda_phys: 0.03,
    alpha: 0.70,
    sigma: 0.08,
    p_fail: 0.07,
    C0: 8.5,
    Cmax: 4000,
  };

  // ── COMPUTE RESULTS ───────────────────────────────────
  function computeAE(params) {
    const { lambda_cog, lambda_phys, alpha, sigma, p_fail, C0, Cmax } = params;
    const beta = 1 - alpha;
    const lambda_eff = alpha * lambda_cog + beta * lambda_phys;
    const mu_fail = 0.15; // expected fractional capability loss

    // Sufficient condition check
    const lhs = lambda_eff;
    const rhs = (sigma * sigma / 2) + (p_fail * mu_fail) + (0.001 / C0);
    const sustainedPositive = lhs > rhs;

    // Failure regime diagnosis
    const noiseCheck = (sigma * sigma / 2) > (lambda_eff - p_fail * mu_fail);
    const satCheck = C0 >= Cmax * 0.9;
    const algoCheck = (0.001 / C0) >= lambda_eff * C0 * (1 - C0 / Cmax);

    let regime = 'SUSTAINED GROWTH';
    let regimeColor = '#22c55e';
    if (satCheck)   { regime = 'FR-2: RESOURCE SATURATION'; regimeColor = '#f0a020'; }
    if (noiseCheck) { regime = 'FR-1: NOISE DOMINANCE';     regimeColor = '#ef4444'; }
    if (algoCheck)  { regime = 'FR-3: ALGORITHMIC LIMIT';   regimeColor = '#bb9af7'; }

    // Project C at t=50
    let C = C0;
    for (let t = 0; t < 50; t++) {
      const growth = lambda_eff * C * (1 - C / Cmax);
      const failed = Math.random() < p_fail;
      if (!failed) C = Math.max(0, C + growth);
    }
    const projectedC = Math.round(C);

    // Cycles to 10× C0
    let C2 = C0, cycles = 0;
    while (C2 < C0 * 10 && cycles < 1000) {
      const growth = lambda_eff * C2 * (1 - C2 / Cmax);
      C2 = Math.max(0, C2 + growth);
      cycles++;
    }
    const to10x = cycles >= 1000 ? '∞' : cycles;

    return {
      lambda_eff: lambda_eff.toFixed(4),
      sufficient_lhs: lhs.toFixed(4),
      sufficient_rhs: rhs.toFixed(4),
      sustainedPositive,
      regime,
      regimeColor,
      projectedC,
      to10x,
      margin: ((lhs - rhs) * 100).toFixed(1),
    };
  }

  // ── RENDER RESULTS ────────────────────────────────────
  function renderResults() {
    const result = computeAE(state);

    // AE verdict
    const verdictEl = document.getElementById('calc-verdict');
    if (verdictEl) {
      verdictEl.textContent = result.sustainedPositive ? '✓ Sustained Positive AE' : '✗ AE Not Sustained';
      verdictEl.style.color = result.sustainedPositive ? '#22c55e' : '#ef4444';
    }

    // Regime
    const regimeEl = document.getElementById('calc-regime');
    if (regimeEl) {
      regimeEl.textContent = result.regime;
      regimeEl.style.color = result.regimeColor;
    }

    // Values
    safeSet('calc-lambda-eff', result.lambda_eff);
    safeSet('calc-lhs', result.sufficient_lhs);
    safeSet('calc-rhs', result.sufficient_rhs);
    safeSet('calc-projected', result.projectedC.toLocaleString());
    safeSet('calc-10x', result.to10x);
    safeSet('calc-margin', result.margin + '%');

    const marginEl = document.getElementById('calc-margin');
    if (marginEl) {
      marginEl.style.color = result.margin > 0 ? '#22c55e' : '#ef4444';
    }

    // Theorem check line
    const checkEl = document.getElementById('calc-theorem-check');
    if (checkEl) {
      checkEl.textContent = `λeff = ${result.lambda_eff}  ${result.sustainedPositive ? '>' : '≤'}  σ²/2 + pfail·μfail + δK/C₀ = ${result.sufficient_rhs}`;
      checkEl.style.color = result.sustainedPositive ? '#4dc8ff' : '#ef4444';
    }
  }

  function safeSet(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  // ── WIRE SLIDERS ──────────────────────────────────────
  function wireSlider(id, param, displayId, decimals = 3) {
    const slider = document.getElementById(id);
    const display = document.getElementById(displayId);
    if (!slider) return;

    slider.addEventListener('input', () => {
      state[param] = parseFloat(slider.value);
      if (display) display.textContent = parseFloat(slider.value).toFixed(decimals);
      renderResults();
    });

    // Set initial display
    if (display) display.textContent = parseFloat(slider.value).toFixed(decimals);
  }

  wireSlider('slider-lambda-cog',  'lambda_cog',  'val-lambda-cog',  3);
  wireSlider('slider-lambda-phys', 'lambda_phys', 'val-lambda-phys', 3);
  wireSlider('slider-alpha',       'alpha',       'val-alpha',       2);
  wireSlider('slider-sigma',       'sigma',       'val-sigma',       2);
  wireSlider('slider-pfail',       'p_fail',      'val-pfail',       2);
  wireSlider('slider-C0',          'C0',          'val-C0',          1);
  wireSlider('slider-Cmax',        'Cmax',        'val-Cmax',        0);

  // ── PRESETS ───────────────────────────────────────────
  const presets = {
    paper: { lambda_cog: 0.05, lambda_phys: 0.03, alpha: 0.70, sigma: 0.08, p_fail: 0.07, C0: 8.5, Cmax: 4000 },
    aggressive: { lambda_cog: 0.10, lambda_phys: 0.08, alpha: 0.75, sigma: 0.05, p_fail: 0.03, C0: 8.5, Cmax: 8000 },
    noisy: { lambda_cog: 0.05, lambda_phys: 0.03, alpha: 0.70, sigma: 0.20, p_fail: 0.15, C0: 8.5, Cmax: 4000 },
    minimal: { lambda_cog: 0.02, lambda_phys: 0.01, alpha: 0.70, sigma: 0.03, p_fail: 0.05, C0: 8.5, Cmax: 2000 },
  };

  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = presets[btn.dataset.preset];
      if (!preset) return;

      Object.assign(state, preset);

      // Update all sliders
      const sliderMap = {
        'slider-lambda-cog':  ['lambda_cog',  'val-lambda-cog',  3],
        'slider-lambda-phys': ['lambda_phys', 'val-lambda-phys', 3],
        'slider-alpha':       ['alpha',       'val-alpha',       2],
        'slider-sigma':       ['sigma',       'val-sigma',       2],
        'slider-pfail':       ['p_fail',      'val-pfail',       2],
        'slider-C0':          ['C0',          'val-C0',          1],
        'slider-Cmax':        ['Cmax',        'val-Cmax',        0],
      };

      Object.entries(sliderMap).forEach(([sliderId, [param, displayId, dec]]) => {
        const slider = document.getElementById(sliderId);
        const display = document.getElementById(displayId);
        if (slider) slider.value = state[param];
        if (display) display.textContent = parseFloat(state[param]).toFixed(dec);
      });

      renderResults();

      // Highlight active preset
      document.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ── INITIAL RENDER ────────────────────────────────────
  renderResults();

})();
