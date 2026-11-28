# Reconnaissance Findings: Glassmorphism & Layout Analysis (`recon-glass.md`)

## 1. Hero Background Image CSS Rules
Controlled by the `.hero` class in `assets/css/style.css` (lines 131–144):
```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('../images/hero-bg.jpg');
  background-attachment: fixed;
  background-size: cover;
  background-position: center top;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
  padding: 120px 0 80px;
}
```
Responsive override for mobile (`@media (max-width: 768px)`, lines 190–195):
```css
@media (max-width: 768px) {
  .hero {
    background-attachment: scroll;
    background-position: top center;
  }
}
```

## 2. Hero Text Container & Elements
Structured in `index.html` (lines 21–33) inside `<section class="hero">`:
```html
<section class="hero">
  <div class="container" style="position: relative; z-index: 2;">
    <div class="hero-eyebrow">🟢 Available for Q1/Q2 Projects · Remote Worldwide</div>
    <h1>I build <span class="accent">AI-native products</span> that ship fast and scale without drama—for founders who need results, not promises.</h1>
    <p class="hero-sub"><span class="typing-text"></span></p>
    <div class="hero-ctas">
      <a href="contact.html" class="btn btn-primary">Hire Me
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      </a>
      <a href="projects.html" class="btn btn-secondary">Explore Projects</a>
    </div>
  </div>
</section>
```
Associated CSS rules in `assets/css/style.css`:
- `.hero .container`: Inline style `position: relative; z-index: 2;`
- `.hero h1`: Lines 145–151 (`font-size: clamp(2rem, 5vw, 3.25rem); color: #ffffff; margin-bottom: 20px; line-height: 1.15; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
- `.hero h1 .accent`: Line 152–154 (`color: var(--accent, #60a5fa);`)
- `.hero .hero-sub`: Lines 155–162 (`font-size: clamp(1rem, 1.3vw, 1.2rem); color: rgba(255, 255, 255, 0.9); max-width: 600px; margin-bottom: 32px; min-height: 1.8em; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
- `.hero .hero-eyebrow`: Lines 163–172 (`font-family: var(--font-mono); font-size: 0.85rem; color: #4ade80; margin-bottom: 16px; display: inline-flex; align-items: center; gap: 8px; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
- `.hero .hero-ctas`: Lines 173–178 (`display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 0;`)

## 3. Ecosystem Overview (Bento Grid) Section Background & Layout
Structured in `index.html` (lines 35–101):
```html
<!-- Bento Grid Section -->
<section class="section container fade-in">
  <div class="section-header" style="margin-bottom: 24px;">
    <div class="section-eyebrow">At a glance</div>
    <h2>Ecosystem Overview</h2>
    <p>Featured work, core tech stack, current availability, and latest writing.</p>
  </div>
  <div class="bento-grid">
    <!-- Bento cards (Large, Small, Wide) -->
  </div>
</section>
```
Associated CSS rules in `assets/css/style.css`:
- Section background: `.section` (line 102: `background: var(--bg); padding: clamp(64px, 8vw, 104px) 0;`) and `.container` (line 101).
- Bento grid & cards (lines 990–1047):
```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.bento-card {
  background: transparent;
  border: none;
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
  box-shadow: none;
}
.bento-large { grid-column: span 2; background: transparent; }
.bento-small { grid-column: span 1; background: transparent; }
.bento-wide { grid-column: 1 / -1; background: transparent; }
```
