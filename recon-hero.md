# Recon Report: Hero Section & Bento Grid (`recon-hero.md`)

## 1. Hero Section Architecture & Text (`index.html`)
- **Container Structure**:
  - Section wrapper: `<section class="hero container">`
  - Inner component: `<div class="terminal-hero">` (styled as a premium IDE window / terminal).
  - Header bar: `<div class="terminal-hero-header">` featuring macOS-style traffic light dots (`dot-red`, `dot-yellow`, `dot-green`) and title `⚡ ~/portfolio/src/hero.tsx`.
  - Body: `<div class="terminal-hero-body">` containing:
    - Command line: `$ ./start-career.sh --mode=production`
    - Eyebrow: `🟢 Available for Q1/Q2 Projects · Remote Worldwide`
    - Headline (`<h1>`): `I build <span class="accent">intelligent</span> digital products that scale.`
    - Subheadline (`<p class="hero-sub">`): `<span class="typing-text"></span>` (populated dynamically via JavaScript).
    - CTAs (`.terminal-ctas`): "Hire Me" (primary button with SVG arrow) and "Explore Projects" (secondary button).
    - Meta info (`.hero-meta`): `🚀 5+ Production Apps`, `⚡ Python · Go · React`, `⏱️ Reply within 24h`.

## 2. Exact Width & Padding Values (`assets/css/style.css`)
- **Global Container (`.container`)**:
  - Max width: `--max-width: 1200px` (adjusts to `1320px` at `>= 1920px`).
  - Padding: `padding-left: clamp(20px, 4vw, 32px); padding-right: clamp(20px, 4vw, 32px);` (+ safe-area-inset adjustments).
- **Hero Section (`.hero`)**:
  - Padding (Desktop): `80px 0 60px`
- **Terminal Hero (`.terminal-hero`)**:
  - Max width: `880px` (centered with `margin: 0 auto`).
- **Terminal Hero Body (`.terminal-hero-body`)**:
  - Padding: `padding: clamp(28px, 4vw, 44px) clamp(24px, 5vw, 48px);`
- **Terminal Hero Header (`.terminal-hero-header`)**:
  - Padding: `12px 20px`

## 3. Bento Grid Structure (`index.html` & `style.css`)
- **Grid Layout (`.bento-grid`)**:
  - CSS: `display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;`
- **Grid Cards**:
  1. **Box 1 (Large - Featured Project)**:
     - Class: `.bento-card bento-large` (`grid-column: span 2`)
     - Content: DevCraft Career case study preview (React, Python, Job APIs, description, "Explore case study →").
  2. **Box 2 (Small - Tech Stack)**:
     - Class: `.bento-card bento-small` (`grid-column: span 1`)
     - Content: Core Stack summary (Python, Go, React, Vercel).
  3. **Box 3 (Small - Location & Status)**:
     - Class: `.bento-card bento-small` (`grid-column: span 1`)
     - Content: Remote Worldwide, Available for Q1/Q2 Projects, status badge (`Available for hire`).
  4. **Box 4 (Wide - Latest Writing)**:
     - Class: `.bento-card bento-wide` (`grid-column: 1 / -1`)
     - Content: Latest Essay ("The Map and the Territory — Two Kinds of Engineering Knowledge") with read button.

## 4. `projects.html` Structure
- **Page Layout**: Standard `.section .container` wrapper.
- **Header**: Eyebrow `03 · Projects`, Title `Projects Showcase`, description.
- **Search & Filters**:
  - Search input (`#project-search`): max-width `400px`.
  - Filter buttons (`#project-filters`): All Projects, React, Python, Go, AI/ML, Landing Page, 3D / Interactive.
- **Projects Grid (`#projects-grid`)**:
  - Responsive grid cards (`.project-card`) with data-tags (`HTML/CSS/JS`, `React`, `Python`, `Go`, `AI/ML`, `Landing Page`, `3D`, etc.), thumbnails, bodies, tags, and case study links.

## 5. Mobile Breakpoints Affecting the Hero
- **`@media (max-width: 900px)`**:
  - Header and nav adjustments.
- **`@media (max-width: 640px)`**:
  - Hero vertical padding reduced: `.hero { padding: 32px 0 20px; }`.
  - Terminal hero body padding reduced: `.terminal-hero-body { padding: 22px; }`.
  - Headline font-size scales down via clamp / rule: `font-size: clamp(1.55rem, 7.5vw, 2.05rem);`.
  - CTAs stack vertically (`flex-direction: column; width: 100%;`).
- **`@media (max-height: 500px) and (orientation: landscape)`**:
  - Compact hero padding: `.hero { padding: 20px 0 12px; }`.
