/* ═══════════════════════════════════════════════════════════
   CHARTS.JS — Simulation Charts & Interactive Visualizations
   ═══════════════════════════════════════════════════════════ */

(function initCharts() {
  'use strict';

  // ── COLOR PALETTE ─────────────────────────────────────
  const C = {
    ice:    '#4dc8ff',
    ice2:   'rgba(77,200,255,0.15)',
    amber:  '#f0a020',
    amber2: 'rgba(240,160,32,0.15)',
    red:    '#ef4444',
    red2:   'rgba(239,68,68,0.15)',
    green:  '#22c55e',
    dim:    '#3d4558',
    dim2:   'rgba(61,69,88,0.5)',
    bg:     '#010308',
    white:  '#eef2f8',
    grid:   'rgba(255,255,255,0.04)',
  };

  // ── SHARED CHART DEFAULTS ─────────────────────────────
  const sharedDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(2,4,8,0.92)',
        borderColor: 'rgba(77,200,255,0.25)',
        borderWidth: 1,
        titleColor: C.ice,
        bodyColor: C.white,
        titleFont: { family: "'JetBrains Mono', monospace", size: 10 },
        bodyFont:  { family: "'JetBrains Mono', monospace", size: 11 },
        padding: 12,
      },
    },
    scales: {
      x: {
        grid: { color: C.grid, drawBorder: false },
        ticks: {
          color: '#565f89',
          font: { family: "'JetBrains Mono', monospace", size: 9 },
        },
        border: { display: false },
      },
      y: {
        grid: { color: C.grid, drawBorder: false },
        ticks: {
          color: '#565f89',
          font: { family: "'JetBrains Mono', monospace", size: 9 },
        },
        border: { display: false },
      },
    },
    interaction: { intersect: false, mode: 'index' },
    elements: {
      point: { radius: 0, hoverRadius: 5 },
      line: { tension: 0.4 },
    },
    animation: { duration: 1800, easing: 'easeInOutQuart' },
  };

  // ── GENERATE SEM DATA ─────────────────────────────────
  function generateSEMData() {
    const T = 100;
    const data = [];
    const upperBand = [];
    const lowerBand = [];

    let C = 8.5;
    const lambda = 0.045;
    const Cmax = 800;
    const sigma = 0.08;
    const pfail = 0.07;

    for (let t = 0; t <= T; t++) {
      const growth = lambda * C * (1 - C / Cmax);
      const noise = (Math.random() - 0.5) * sigma * C;
      const failed = Math.random() < pfail;
      if (!failed) C = Math.max(0, C + growth + noise);
      data.push(Math.round(C * 10) / 10);
      upperBand.push(Math.round(C * 1.15 * 10) / 10);
      lowerBand.push(Math.round(C * 0.87 * 10) / 10);
    }
    return { data, upperBand, lowerBand };
  }

  function generateRLData() {
    const data = [];
    let C = 8.5;
    const lambda = 0.008;
    const Cmax = 65;
    for (let t = 0; t <= 100; t++) {
      const growth = lambda * C * (1 - C / Cmax);
      C = Math.max(0, C + growth + (Math.random() - 0.5) * 0.4);
      data.push(Math.round(C * 10) / 10);
    }
    return data;
  }

  function generateStaticData() {
    return Array.from({ length: 101 }, () => 8.5 + (Math.random() - 0.5) * 0.3);
  }

  function generateAEData(semData) {
    return semData.map((v, i) => {
      if (i === 0) return 0;
      return Math.max(0, Math.round((v - semData[i - 1]) * 100) / 100);
    });
  }

  const labels = Array.from({ length: 101 }, (_, i) => i % 10 === 0 ? String(i) : '');
  const semResult = generateSEMData();
  const rlData = generateRLData();
  const staticData = generateStaticData();
  const aeData = generateAEData(semResult.data);

  // ── CHART 1: CAPABILITY TRAJECTORIES ─────────────────
  function initCapabilityChart() {
    const canvas = document.getElementById('chart-capability');
    if (!canvas) return;
    canvas.height = 320;

    new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          // SEM band (upper)
          {
            data: semResult.upperBand,
            borderWidth: 0,
            backgroundColor: 'rgba(77,200,255,0.06)',
            fill: '+1',
            tension: 0.4,
            pointRadius: 0,
          },
          // SEM band (lower)
          {
            data: semResult.lowerBand,
            borderWidth: 0,
            backgroundColor: 'rgba(77,200,255,0.06)',
            fill: false,
            tension: 0.4,
            pointRadius: 0,
          },
          // SEM median
          {
            label: 'SEM Agent',
            data: semResult.data,
            borderColor: C.ice,
            borderWidth: 2,
            backgroundColor: 'transparent',
            fill: false,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: C.ice,
          },
          // RL
          {
            label: 'RL Baseline',
            data: rlData,
            borderColor: C.amber,
            borderWidth: 1.5,
            borderDash: [6, 4],
            backgroundColor: 'transparent',
            fill: false,
            tension: 0.4,
            pointRadius: 0,
          },
          // Static
          {
            label: 'Static Baseline',
            data: staticData,
            borderColor: C.dim,
            borderWidth: 1,
            borderDash: [2, 4],
            backgroundColor: 'transparent',
            fill: false,
            tension: 0,
            pointRadius: 0,
          },
        ],
      },
      options: {
        ...sharedDefaults,
        scales: {
          ...sharedDefaults.scales,
          x: {
            ...sharedDefaults.scales.x,
            title: {
              display: true,
              text: 'Evolutionary Cycle t',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
          y: {
            ...sharedDefaults.scales.y,
            title: {
              display: true,
              text: 'Capability C(t)',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
        },
        plugins: {
          ...sharedDefaults.plugins,
          tooltip: {
            ...sharedDefaults.plugins.tooltip,
            callbacks: {
              label: (ctx) => {
                const labels = ['SEM Band+', 'SEM Band−', 'SEM', 'RL', 'Static'];
                return `${labels[ctx.datasetIndex]}: ${ctx.parsed.y.toFixed(1)}`;
              },
            },
          },
        },
      },
    });
  }

  // ── CHART 2: AE OVER TIME ─────────────────────────────
  function initAEChart() {
    const canvas = document.getElementById('chart-ae');
    if (!canvas) return;
    canvas.height = 240;

    const aeSmoothed = aeData.map((v, i, arr) => {
      if (i < 3) return v;
      return (arr[i] + arr[i-1] + arr[i-2] + arr[i-3]) / 4;
    });

    const threshold = Array(101).fill(0);

    new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'AE(t) — SEM',
            data: aeSmoothed,
            borderColor: C.ice,
            borderWidth: 1.5,
            backgroundColor: 'rgba(77,200,255,0.07)',
            fill: true,
            tension: 0.5,
            pointRadius: 0,
          },
          {
            label: 'AE = 0 threshold',
            data: threshold,
            borderColor: 'rgba(239,68,68,0.4)',
            borderWidth: 1,
            borderDash: [4, 4],
            backgroundColor: 'transparent',
            fill: false,
            tension: 0,
            pointRadius: 0,
          },
        ],
      },
      options: {
        ...sharedDefaults,
        scales: {
          ...sharedDefaults.scales,
          x: {
            ...sharedDefaults.scales.x,
            title: {
              display: true,
              text: 'Cycle t',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
          y: {
            ...sharedDefaults.scales.y,
            title: {
              display: true,
              text: 'AE(t) = dC/dt',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
        },
      },
    });
  }

  // ── CHART 3: PROTOTYPE LEARNING CURVE ─────────────────
  function initPrototypeChart() {
    const canvas = document.getElementById('chart-prototype');
    if (!canvas) return;
    canvas.height = 280;

    // Simulate prototype data: 38.2% → 78.4% over 50 iterations
    const semPrototype = [];
    let val = 38.2;
    for (let i = 0; i <= 50; i++) {
      const remaining = 78.4 - val;
      val += remaining * 0.065 + (Math.random() - 0.5) * 1.2;
      val = Math.min(val, 82);
      semPrototype.push(Math.round(val * 10) / 10);
    }
    semPrototype[0] = 38.2;

    const staticProto = Array(51).fill(38.2).map(v => v + (Math.random() - 0.5) * 0.8);

    const upperSD = semPrototype.map(v => Math.min(v + 3.5, 85));
    const lowerSD = semPrototype.map(v => Math.max(v - 3.5, 35));

    const protoLabels = Array.from({ length: 51 }, (_, i) => i % 10 === 0 ? String(i) : '');

    new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: protoLabels,
        datasets: [
          // SD band top
          {
            data: upperSD,
            borderWidth: 0,
            backgroundColor: 'rgba(77,200,255,0.06)',
            fill: '+1',
            tension: 0.4,
            pointRadius: 0,
          },
          // SD band bottom
          {
            data: lowerSD,
            borderWidth: 0,
            backgroundColor: 'rgba(77,200,255,0.06)',
            fill: false,
            tension: 0.4,
            pointRadius: 0,
          },
          {
            label: 'SEM Agent (self-modifying)',
            data: semPrototype,
            borderColor: C.ice,
            borderWidth: 2.5,
            backgroundColor: 'transparent',
            fill: false,
            tension: 0.5,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: C.ice,
          },
          {
            label: 'Static Agent (no modification)',
            data: staticProto,
            borderColor: '#ef4444',
            borderWidth: 1.5,
            borderDash: [5, 4],
            backgroundColor: 'transparent',
            fill: false,
            tension: 0,
            pointRadius: 0,
          },
        ],
      },
      options: {
        ...sharedDefaults,
        scales: {
          ...sharedDefaults.scales,
          x: {
            ...sharedDefaults.scales.x,
            title: {
              display: true,
              text: 'Self-Modification Iteration',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
          y: {
            ...sharedDefaults.scales.y,
            min: 30,
            max: 90,
            title: {
              display: true,
              text: 'Task Success Rate (%)',
              color: '#565f89',
              font: { family: "'JetBrains Mono', monospace", size: 9 },
            },
          },
        },
        plugins: {
          ...sharedDefaults.plugins,
          tooltip: {
            ...sharedDefaults.plugins.tooltip,
            callbacks: {
              label: (ctx) => `${ctx.dataset.label || ''}: ${ctx.parsed.y.toFixed(1)}%`,
            },
          },
        },
      },
    });
  }

  // ── COUNTER ANIMATION ─────────────────────────────────
  function animateCounter(el, target, duration = 2000, suffix = '') {
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const val = ease * target;
      el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ── INIT COUNTERS ON SCROLL ───────────────────────────
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, 2200, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => {
    counterObserver.observe(el);
  });

  // ── INIT CHARTS ON SCROLL ─────────────────────────────
  let chartsInitialized = false;
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !chartsInitialized) {
        chartsInitialized = true;

        // Load Chart.js then init
        if (typeof Chart !== 'undefined') {
          initCapabilityChart();
          initAEChart();
          initPrototypeChart();
        } else {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
          script.onload = () => {
            initCapabilityChart();
            initAEChart();
            initPrototypeChart();
          };
          document.head.appendChild(script);
        }
      }
    });
  }, { threshold: 0.1 });

  const simSection = document.getElementById('simulation');
  if (simSection) chartObserver.observe(simSection);

})();
