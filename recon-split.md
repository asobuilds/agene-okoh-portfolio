# Recon Findings: Hero Section & Navigation in Dark Mode

## 1. Hero Section HTML Structure (`index.html`)
```html
<!-- Hero Section -->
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

## 2. CSS Rules for `.hero` (`assets/css/style.css`)
```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-image: linear-gradient(to right, rgba(10, 10, 15, 0.95) 0%, rgba(10, 10, 15, 0.7) 50%, rgba(10, 10, 15, 0.3) 100%), url('../images/home-new.jpg');
  background-attachment: fixed;
  background-size: cover;
  background-position: center top;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
  padding: 120px 0 80px;
}
.hero h1 {
  font-size: clamp(2rem, 5vw, 3.25rem);
  color: #ffffff;
  margin-bottom: 20px;
  line-height: 1.15;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}
.hero h1 .accent {
  color: var(--accent, #60a5fa);
}
.hero .hero-sub {
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  margin-bottom: 32px;
  min-height: 1.8em;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}
.hero .hero-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: #4ade80;
  margin-bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}
.hero .hero-ctas {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 0;
}
.hero .btn-secondary {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(8px);
}
.hero .btn-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
  color: #ffffff;
}
@media (max-width: 768px) {
  .hero {
    background-attachment: scroll;
    background-position: top center;
  }
}
```

## 3. Navigation Text Color Analysis in Dark Mode (`assets/css/style.css`)
- **Nav Link Style Rules:**
  ```css
  .nav-links a { color: var(--text-muted); font-size: 0.9rem; font-weight: 500; padding: 8px 14px; border-radius: 8px; transition: all var(--transition); }
  .nav-links a:hover { color: var(--text); background: var(--accent-soft); }
  .nav-links a.active { color: var(--accent); background: var(--accent-soft); }
  ```
- **Variable Definitions:**
  - `:root`: `--text-muted: #a1a1aa;`
  - `[data-theme="dark"]`: `--text-muted: #a1a1aa;`
- **Why Navigation Text Appears Dark/Dim in Dark Mode:**
  1. Unselected navigation links use `color: var(--text-muted)`, which evaluates to `#a1a1aa` (a mid-gray color).
  2. In dark mode (`[data-theme="dark"]`), `--text-muted` is set to the exact same value as default (`#a1a1aa`), rather than being adjusted for higher contrast against the dark background (`#0a0a0f` / `#111823`).
  3. Consequently, unselected nav links appear dark/dim (`#a1a1aa`) against the dark navbar/header background, leading to lower legibility.
