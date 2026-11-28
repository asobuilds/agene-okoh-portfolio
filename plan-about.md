# Comprehensive Execution Plan: About Page & Home Page UI/UX Restructuring

This plan outlines the precise steps required to restructure the portfolio's About page (`about.html`) and Home page (`index.html`), shifting the profile portrait and floating badges to a prominent storytelling role on the About page while optimizing the Home page hero layout for maximum visual impact.

---

## Objective 1: Restructure the About Page (`about.html`)
*Incorporate the profile image with floating badges seamlessly into the aside section, elevating the engineer's personal narrative.*

1. **DOM Structure Update (`about.html`)**:
   - Locate the `<aside>` element inside `.about-grid`.
   - Insert the `.hero-portrait-wrap` component directly at the top of the `<aside>` (above `.facts-list`).
   - Include the portrait image (`assets/images/profile.jpg`) and animated floating badges (`🧠 AI-Native` and `⚡ 60fps UX`).
   ```html
   <aside>
     <div class="hero-portrait-wrap" style="margin-bottom: 28px;">
       <div class="hero-portrait">
         <img src="assets/images/profile.jpg" alt="Agene S. Okoh" />
       </div>
       <div class="floating-badge badge-1">🧠 AI-Native</div>
       <div class="floating-badge badge-2">⚡ 60fps UX</div>
     </div>
     <div class="facts-list">
       ...
     </div>
     ...
   </aside>
   ```

2. **Narrative & Storytelling Enhancement**:
   - Refine the text content within the main column of `about.html` to create a cohesive narrative arc:
     - **The Transition:** Philosophy → Engineering (rigor, mental models, structured thinking).
     - **The Craft:** Python, Go, React, and AI-augmented workflows.
     - **The Impact:** Real-world problem solving (e.g., Plant Assistant for agriculture, NativityGuard for public safety).
     - **The Vision:** Collaborations, technical leadership, and building high-performance systems.

3. **Styling & Spacing Polish**:
   - Ensure vertical spacing between the portrait widget, facts list, download resume button, and resume preview iframe is balanced and visually harmonious.
   - Verify that absolute badge positioning interacts correctly within the aside container on desktop and gracefully collapses on mobile (`max-width: 768px`).

---

## Objective 2: Optimize the Home Page (`index.html`)
*Remove the profile portrait from the hero section and restructure the hero grid to create a balanced, engaging landing experience.*

1. **DOM Cleanup (`index.html`)**:
   - Remove the `<div class="hero-portrait-wrap">...</div>` block from `.hero-grid`.

2. **Hero Grid Layout Adjustment**:
   - Update `.hero-grid` styling or class structure so that without the second portrait column, the `.hero-content` spans full width with an optimized max-width and centered/left-aligned presentation.
   - **Design Option A (Centered Hero):** Set `.hero-grid` to single-column (`grid-template-columns: 1fr; max-width: 800px; margin: 0 auto; text-align: center;`), centering the eyebrow, h1, typing subtext, CTAs, and meta items for a high-impact, modern SaaS landing aesthetic.
   - **Design Option B (Left-Aligned Hero with Max-Width):** Keep left alignment with a generous `max-width: 720px` to maintain scannability while removing empty grid tracks.
   - *Recommendation:* Adopt a centered or expansive layout with optimized typography padding to ensure the hero feels deliberate, striking, and uncluttered.

---

## Objective 3: CSS & Responsive Verification (`assets/css/style.css`)
1. **Grid Adjustments**:
   - Add/adjust CSS rules for `.hero-grid` when `.hero-portrait-wrap` is removed (e.g. supporting single-column full-width or centered hero mode).
2. **Aside Portrait Scaling**:
   - Ensure `.hero-portrait` inside `.about-grid aside` scales appropriately (e.g. max-width 280px-320px, centered within the aside column).
3. **Media Queries**:
   - Verify that mobile and tablet viewports (`< 900px`, `< 768px`) maintain correct padding, font scaling, and stacking order.

---

## Objective 4: Verification & Quality Assurance
1. **Visual Inspection**:
   - Open `index.html` and `about.html` locally via Python HTTP server (`python -m http.server 8000`) or browser preview.
   - Verify zero layout shift, crisp image rendering, and smooth floating badge animations.
2. **Link & Asset Integrity**:
   - Confirm all relative image paths (`assets/images/profile.jpg`), resume PDFs, and navigation links remain intact and functional.
3. **Build & Health Check**:
   - Run portfolio build scripts (`npm run build`) and health verification (`./health-check.ps1`) to ensure RSS, search index, and static assets are fully synchronized.
