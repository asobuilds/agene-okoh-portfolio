# Reconnaissance Findings: About Page & Profile Image Integration

## 1. Current About Page Layout (`about.html`)
- **Structure:**
  - `<main class="page" id="main">`
  - `<section class="section container fade-in">`
  - `<div class="section-header">` containing eyebrow (`01 · About`) and `<h1>About Me</h1>`
  - `<div class="about-grid">` — a two-column grid (`2fr 1fr` on desktop, stacking on mobile):
    - **Main Column (Left):** Introductory paragraphs, `.now-section` (🔭 Currently list), and closing call-to-action text.
    - **Aside Column (Right):** `<aside>` containing:
      - `.facts-list` (Location, Role, Background, Status)
      - Download Resume Button (`.btn.btn-primary`)
      - Resume Preview (`.pdf-container` with `iframe`)

## 2. Profile Image Structure & CSS Classes on Index (`index.html`)
- **Exact HTML Structure:**
  ```html
  <div class="hero-portrait-wrap">
    <div class="hero-portrait">
      <img src="assets/images/profile.jpg" alt="Agene S. Okoh" />
    </div>
    <div class="floating-badge badge-1">🧠 AI-Native</div>
    <div class="floating-badge badge-2">⚡ 60fps UX</div>
  </div>
  ```
- **Key CSS Classes & Selectors (`assets/css/style.css`):**
  - `.hero-portrait-wrap`: `position: relative; max-width: 340px; justify-self: center;`
  - `.hero-portrait`: `position: relative; aspect-ratio: 1; max-width: 340px; justify-self: center;`
  - `.hero-portrait img`: `width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-xl); box-shadow: var(--shadow-lg); border: 1px solid var(--border); position: relative; z-index: 1;`
  - `.hero-portrait::before`: Glowing background blur effect (`inset: -16px; background: linear-gradient(135deg, var(--accent), var(--success)); opacity: 0.15; filter: blur(20px);`).
  - `.floating-badge`: `position: absolute; background: var(--bg-card); border: 1px solid var(--border); padding: 8px 14px; border-radius: 999px; font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600; box-shadow: var(--shadow); z-index: 2; animation: floatBadge 4s ease-in-out infinite; white-space: nowrap; color: var(--text);`
  - `.badge-1`: `top: 15%; left: -24px;`
  - `.badge-2`: `bottom: 15%; right: -24px; animation-delay: -2s;`
  - `@media (max-width: 768px)`: `.floating-badge { display: none; }` (hidden on smaller screens for layout stability).

## 3. Integration Strategy for About Page (`about.html`)
To integrate the profile image and floating badges into `about.html`:
1. **Placement:** Insert the `hero-portrait-wrap` block at the top of the `<aside>` section in `about.html` (above `.facts-list`), serving as a strong visual anchor for the About page.
2. **Styling & Responsiveness:** 
   - Reuse existing classes (`hero-portrait-wrap`, `hero-portrait`, `floating-badge`, `badge-1`, `badge-2`) directly since they are already fully defined in `assets/css/style.css`.
   - Ensure wrapper has appropriate margin (e.g. `margin-bottom: 24px;` or similar) so it spacing sits cleanly above the facts list.
3. **Accessibility:** Keep `alt="Agene S. Okoh"` on the image for screen readers and SEO consistency across pages.
