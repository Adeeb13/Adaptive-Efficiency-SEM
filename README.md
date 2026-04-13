# Adaptive Efficiency & the Self-Evolving Machine
## Research Paper Website

**By Kazi Mahir Adeeb** · S M Shadman Khan · Abuhena Shuvro

---

## Overview

This is the official research website for the paper:

> **"Adaptive Efficiency in Self-Improving AI Systems: A Unified Framework for Cognitive Self-Optimisation at the Intersection of Artificial Intelligence and Physics"**

The website presents the complete paper in an immersive, interactive format — designed to convince researchers, professors, and scientists of the validity and revolutionary potential of the Self-Evolving Machine (SEM) and Adaptive Efficiency (AE) framework.

---

## File Structure

```
sem-website/
├── index.html              ← Main entry point (deploy this)
├── README.md               ← This file
│
├── css/
│   ├── base.css            ← Variables, reset, typography, layout
│   ├── nav.css             ← Navigation, loader animations
│   ├── hero.css            ← Hero section, background effects
│   ├── sections.css        ← All content sections styling
│   └── interactive.css     ← AE Calculator, interactive elements
│
└── js/
    ├── background.js       ← Neural particle field canvas animation
    ├── nav.js              ← Navigation, cursor, scroll reveal
    ├── charts.js           ← Chart.js simulation visualizations
    ├── architecture.js     ← Interactive SEM architecture diagram
    └── calculator.js       ← Live AE Theorem Calculator
```

---

## Features

- **Custom animated cursor** with amber/ice color states
- **Neural particle field** background with interactive mouse repulsion
- **Animated SVG architecture diagram** with live AE(t) and C(t) counters
- **Three interactive Chart.js charts**: capability trajectories, AE over time, prototype learning curve
- **Interactive AE Theorem Calculator** — adjust all 7 parameters, get real-time theorem verdict, failure regime diagnosis, and projections
- **Scroll-reveal animations** on all sections
- **Fully responsive** — mobile, tablet, desktop
- **All 12 sections** of the paper presented visually

---

## Deployment — GitHub Pages

### Method 1: GitHub Pages (Recommended — Free)

1. Create a new GitHub repository named `sem-research` (or any name)
2. Upload the entire `sem-website/` folder contents to the repo root
3. Go to **Settings → Pages**
4. Set Source to `main` branch, root `/`
5. Your site will be live at: `https://yourusername.github.io/sem-research/`

### Method 2: Netlify (Drag & Drop — Instant)

1. Go to [netlify.com](https://netlify.com)
2. Drag the `sem-website/` folder onto the deploy area
3. Done. Live in seconds with a Netlify URL.

### Method 3: Vercel

```bash
npm i -g vercel
cd sem-website
vercel
```

---

## Local Preview

Simply open `index.html` in any modern browser. No build step required — pure HTML/CSS/JS.

Or use a local server for best results:
```bash
cd sem-website
python -m http.server 8080
# Open: http://localhost:8080
```

---

## Customization

- **Paper PDF link**: Search for `href="https://arxiv.org"` in index.html and replace with your actual paper URL
- **Author contact**: Add links in the `#author` section
- **Colors**: Edit `css/base.css` `:root` variables
- **Calculator defaults**: Edit `presets.paper` in `js/calculator.js`

---

## Tech Stack

- Pure HTML5 / CSS3 / Vanilla JavaScript
- [Chart.js 4.4.1](https://chartjs.org) — data visualization
- [Google Fonts](https://fonts.google.com) — Cormorant Garamond, Syne, JetBrains Mono
- No frameworks. No build tools. No dependencies to install.

---

## Citation

```bibtex
@article{adeeb2025adaptive,
  title   = {Adaptive Efficiency in Self-Improving AI Systems: 
             A Unified Framework for Cognitive Self-Optimisation 
             at the Intersection of Artificial Intelligence and Physics},
  author  = {Adeeb, Kazi Mahir and Khan, S M Shadman and Shuvro, Abuhena},
  year    = {2025}
}
```

---

*This research is the original work and core idea of Kazi Mahir Adeeb.*  
*The SEM and AE framework will form the foundation of a future AI & robotics startup.*
