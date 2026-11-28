# Recon Report: Hero, Bento Grid, Profile Image, and Mobile Breakpoints

This document provides exact HTML structures, class names, CSS styles, asset paths, and mobile breakpoints inspected from `index.html` and `assets/css/style.css` for Agent 3.

---

## 1. Profile Image Asset Path
- **Path:** `assets/images/profile.jpg`
- **Usage Locations:**
  - `index.html`: `<meta property="og:image" content="assets/images/profile.jpg" />` (Line 10)
  - `about.html`: `<img src="assets/images/profile.jpg" alt="Agene S. Okoh" />` (Line 36)

---

## 2. Terminal Hero Container
### HTML Structure (`index.html` lines 21–46):
```html
<section class="hero container">
  <div class="terminal-hero">
    <div class="terminal-hero-header">
      <div class="terminal-dots">
        <span class="dot dot-red"></span>
        <span class="dot dot-yellow"></span>
        <span class="dot dot-green"></span>
      </div>
      <div class="terminal-title">
        <span class="terminal-tab-icon">⚡</span> ~/portfolio/src/hero.tsx
      </div>
    </div>
    <div class="terminal-hero-body">
      <div class="terminal-line"><span class="t-prompt">$</span> <span class="t-command">./start-career.sh --mode=production</span></div>
      <div class="hero-eyebrow" style="margin: 12px 0 16px;">🟢 Available for Q1/Q2 Projects · Remote Worldwide</div>
      <h1>I build <span class="accent">AI-native products</span> that ship fast and scale without drama—for founders who need results, not promises.</h1>
      <p class="hero-sub"><span class="typing-text"></span></p>
      <div class="terminal-ctas">
        <a href="contact.html" class="btn btn-primary">Hire Me
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <a href="projects.html" class="btn btn-secondary">Explore Projects</a>
      </div>
    </div>
  </div>
</section>
```

### CSS Styles (`assets/css/style.css` lines 858–943):
```css
.terminal-hero {
  max-width: 860px;
  margin: 0 auto;
  background: var(--bg-card, #0a0e14);
  border: 1px solid var(--border-strong, #2a3648);
  border-radius: var(--radius-xl, 16px);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.04) inset;
  overflow: hidden;
  font-family: var(--font-mono);
  text-align: left;
}
.terminal-hero-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: var(--bg-alt, #111823);
  border-bottom: 1px solid var(--border, #1d2735);
}
.terminal-dots {
  display: flex;
  gap: 8px;
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.dot-red { background: #ff5f56; border: 1px solid #e0443e; }
.dot-yellow { background: #ffbd2e; border: 1px solid #dea123; }
.dot-green { background: #27c93f; border: 1px solid #1aab29; }
.terminal-title {
  font-size: 0.8rem;
  color: var(--text-muted, #8b98ab);
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 8px;
}
.terminal-tab-icon {
  color: var(--accent);
}
.terminal-hero-body {
  padding: clamp(28px, 4vw, 44px) clamp(24px, 5vw, 48px);
  color: var(--text, #e6edf6);
  background: var(--bg-card, #0a0e14);
}
.terminal-line {
  margin-bottom: 12px;
  font-size: clamp(0.85rem, 1.1vw, 0.95rem);
}
.t-prompt {
  color: var(--success, #22c55e);
  font-weight: 700;
}
.t-command {
  color: var(--accent, #60a5fa);
}
.terminal-hero-body h1 {
  font-family: var(--font-sans);
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  color: var(--text, #e6edf6);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.terminal-hero-body h1 .accent {
  color: var(--accent, #60a5fa);
}
.terminal-hero-body .hero-sub {
  font-family: var(--font-mono);
  font-size: clamp(0.95rem, 1.2vw, 1.12rem);
  color: var(--text-muted, #8b98ab);
  margin-bottom: 28px;
  line-height: 1.6;
}
.terminal-ctas {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}
@media (max-width: 640px) {
  .terminal-hero-body { padding: 22px; }
  .terminal-hero-body h1 { font-size: 1.5rem; }
}
```

---

## 3. Bento Grid Structure
### HTML Structure (`index.html` lines 55–111):
```html
<div class="bento-grid">
  <!-- Box 1 (Large): Featured Project -->
  <a href="projects/devcraft-career.html" class="bento-card bento-large">
    <div>
      <div class="section-eyebrow" style="margin-bottom: 8px;">Featured Project</div>
      <h3 style="font-size: 1.5rem; margin-bottom: 12px;">DevCraft Career</h3>
      <p>A professional CV builder that scans the internet for matching jobs and sends users the apply link. Deployed and in production use.</p>
      <div class="tags" style="margin-top: 16px;">
        <span class="tag">React</span>
        <span class="tag">Python</span>
        <span class="tag">Job APIs</span>
      </div>
    </div>
    <div style="margin-top: 24px; font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 6px;">
      Explore case study →
    </div>
  </a>

  <!-- Box 2 (Small): Tech Stack -->
  <div class="bento-card bento-small">
    <div>
      <div class="section-eyebrow" style="margin-bottom: 8px;">Tech Stack</div>
      <h3 style="font-size: 1.25rem; margin-bottom: 8px;">Core Stack</h3>
      <p style="font-size: 0.9rem;">Python, Go, React, Vercel</p>
    </div>
    <div class="tags" style="margin-top: 16px;">
      <span class="tag">Python</span>
      <span class="tag">Go</span>
      <span class="tag">React</span>
      <span class="tag">Vercel</span>
    </div>
  </div>

  <!-- Box 3 (Small): Location & Status -->
  <div class="bento-card bento-small">
    <div>
      <div class="section-eyebrow" style="margin-bottom: 8px;">Location & Status</div>
      <h3 style="font-size: 1.25rem; margin-bottom: 8px;">Remote Worldwide</h3>
      <p style="font-size: 0.9rem;">Available for Q1/Q2 Projects.</p>
    </div>
    <div style="margin-top: 16px;">
      <span class="status-badge">Available for hire</span>
    </div>
  </div>

  <!-- Box 4 (Wide): Latest Writing -->
  <a href="blog/map-and-territory.html" class="bento-card bento-wide">
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
      <div>
        <div class="section-eyebrow" style="margin-bottom: 6px;">Latest Writing · Essay</div>
        <h3 style="font-size: 1.25rem; margin-bottom: 6px;">The Map and the Territory — Two Kinds of Engineering Knowledge</h3>
        <p style="font-size: 0.9rem;">Software engineering vs infrastructure — a philosophical look at where value sits in the AI era.</p>
      </div>
      <span class="btn btn-secondary" style="white-space: nowrap; flex-shrink: 0;">Read essay →</span>
    </div>
  </a>
</div>
```

### CSS Styles (`assets/css/style.css` lines 948–1006):
```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.bento-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all var(--transition);
  position: relative;
  overflow: hidden;
  text-decoration: none;
  color: var(--text);
  box-shadow: var(--shadow-sm);
}
.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lg);
  color: var(--text);
}
.bento-large {
  grid-column: span 2;
  background: linear-gradient(135deg, var(--bg-card), var(--bg-alt));
}
.bento-small {
  grid-column: span 1;
}
.bento-wide {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, var(--bg-card), var(--accent-soft));
}
@media (max-width: 1024px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .bento-large {
    grid-column: span 2;
  }
  .bento-small {
    grid-column: span 1;
  }
  .bento-wide {
    grid-column: span 2;
  }
}
@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .bento-large, .bento-small, .bento-wide {
    grid-column: span 1;
  }
}
```

---

## 4. Current Mobile Breakpoints
The codebase includes comprehensive responsive breakpoints defined in `assets/css/style.css`:

1. **`@media (max-width: 1080px)` / `(max-width: 1024px)`**:
   - Disables TOC sidebar (`.toc-sidebar { display: none; }`)
   - Adjusts hero grid gap (`40px`), about grid gap (`32px`)
   - Bento grid switches from 3 columns to 2 columns (`repeat(2, 1fr)`).

2. **`@media (max-width: 900px)`**:
   - Enables hamburger menu (`.menu-toggle { display: grid; }`)
   - Converts `.nav-links` into a dropdown drawer (`position: fixed; top: calc(32px + var(--header-h));`)
   - Adjusts status-bar top/padding, about-grid layout.

3. **`@media (max-width: 768px)`**:
   - Hero grid single column (`grid-template-columns: 1fr`)
   - Hero portrait max-width `220px`
   - Services grid and projects grid single column
   - Process grid 2 columns (`repeat(2, 1fr)`)
   - Bento grid single column (`1fr`)
   - Hides floating badges (`.floating-badge { display: none; }`).

4. **`@media (max-width: 640px)`**:
   - Root font-size and header height adjustments
   - Hero padding and typography updates (`font-size: clamp(1.55rem, 7.5vw, 2.05rem)`)
   - Hero CTAs stack vertically (`flex-direction: column; align-items: stretch;`)
   - Card padding `18px`, project thumb aspect-ratio `2/1`.

5. **`@media (max-width: 480px)`**:
   - `html { font-size: 15px; }`
   - `:root { --header-h: 60px; }`
   - Metrics grid single column (`1fr`)
   - Form inputs font-size `16px` (prevents iOS auto-zoom)
   - Skills grid 2 columns (`repeat(2, 1fr)`).

6. **Smaller Breakpoints (`400px`, `360px`, `340px`)**:
   - Fine-tunes container padding, hero portrait scaling (`150px`), and hiding secondary status bar items (`#status-left`).

7. **Landscape & Motion / Print Queries**:
   - `@media (max-height: 500px) and (orientation: landscape)`: reduces vertical padding for landscape phones.
   - `@media (prefers-reduced-motion: reduce)`: disables animations and smooth scrolling.
   - `@media (hover: none)`: disables hover lift transforms on touch devices.
   - `@media print`: hides non-printable navigation/UI chrome.
