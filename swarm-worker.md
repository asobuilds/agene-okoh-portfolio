# Swarm Worker — Three Design & Dev Tasks

This subagent coordinates three parallel tasks to elevate the portfolio site. Each task is owned by a dedicated agent (Agent 1, Agent 2, Agent 3) and described below.

---

## Task 1 — Agent 1: Redesign `index.html` & `assets/css/style.css`

**Goal:** A highly professional, modern, and interactive homepage that showcases advanced CSS/JS skills.

### What to improve
- **Visual design:** Refine colour palette, typography, spacing, and depth (shadows, gradients, layered shapes). Consider a subtle dark‑mode toggle.
- **Hero section:** Add an animated typing effect, a dynamic background (canvas particles or moving shapes), and a CTA that interacts on hover/focus.
- **Services grid:** Introduce hover‑3D tilt, lift, or micro‑interactions (e.g., reveal icon on hover).
- **Projects grid:** Lift the existing grid from `projects.html` into the home page with filterable categories and smooth masonry‑style transitions.
- **Interactive elements:**
  - Scroll‑reveal animations (Intersection Observer or CSS `fade-in`).
  - Parallax or mouse‑tracked background shapes.
  - Progress‑reading bar at top.
- **Responsive:** Ensure all works from 320px to 1440px+; use CSS‑only where possible, minimal vanilla JS.
- **Assets:** Update or add SVG icons, favicons, and any new images. Keep `profile.jpg` or replace with a high‑quality version.

### Deliverables
- Updated `index.html` with semantic markup and minimal JS hooks.
- Updated `assets/css/style.css` with new variables, components, and animations (no external CSS frameworks).
- Any new JS file (inline or `assets/js/script.js`) for interactions that can’t be done in pure CSS.
- Updated `assets/images/` if new images are added.

### Evaluation criteria
- Visual polish and coherence.
- Smoothness of animations (60fps, no jank).
- Mobile responsiveness.
- Accessibility (colour contrast, focus states, ARIA).
- Code quality (no unused selectors, commented variables, logical organisation).

---

## Task 2 — Agent 2: Enhance `projects/` & `projects.html` – dynamic filterable grid

**Goal:** Turn the static project grid into a client‑side filterable showcase using vanilla JS.

### What to build
- **Filter controls:** Add a small UI near the top of `projects.html` (or a dedicated filter page) with checkboxes or tags for categories: *React, Python, Go, AI/ML, Streamlit, Landing Page, Selar, Systeme.io, Vercel, GIS, 3D, Voice, etc.*
- **Grid behaviour:** When a filter is selected, only matching `.project-card` elements remain visible; others are hidden with a fade/scale transition.
- **Clear filters:** Button to show all projects.
- **Search (optional):** Live search by project title/tag.
- **State persistence:** Store the active filter in `localStorage` so the selection survives a page reload.
- **No external libraries:** Use only DOM APIs, `matchSelector`, and CSS transitions.
- **Maintain existing project cards** (all six HTML files in `projects/`). Only `projects.html` and the underlying HTML need changes; do NOT modify the individual case‑study HTML files.

### Deliverables
- Modified `projects.html` with filter UI, script block, and updated grid.
- Tiny vanilla‑JS module (can be inline or `assets/js/projects-filter.js`) that handles filtering, persistence, and optional search.
- Updated `assets/css/style.css` if new component styles are needed (filter buttons, active state).
- A brief `README.md` snippet in the repo root describing how the filter works (optional).

### Evaluation criteria
- Correct filtering logic (AND/OR semantics as chosen).
- Smooth visual transition when showing/hiding items.
- Keyboard accessibility (focusable filter buttons, logical tab order).
- No `console` errors.
- Works on mobile and desktop.

---

## Task 3 — Agent 3: Build interactive `playground.html` page

**Goal:** A stand‑alone page that demonstrates a small algorithm visualisation or mini‑game, pure JavaScript (no frameworks).

### Options (choose one)
1. **Sorting algorithm visualiser** – bubble sort, merge sort, or quick sort with moving bars, speed control, and "Run" / "Reset" buttons.
2. **Particle / physics sandbox** – drag‑to‑create particles that bounce off walls and each other, with colour/size controls.
3. **Simple 2D game** – e.g., a snake clone, pong, or a “collect the falling objects” game with score and level progression.
4. **Intermandalas / generative art** – mouse‑driven canvas drawing that creates recursive or fractal patterns.

### Requirements
- **`playground.html`** at repo root (next to `index.html`, `about.html`, etc.).
- **Linked CSS** from `assets/css/style.css` (or a minimal inline `<style>`).
- **Linked JS** that sets up the canvas/interactivity.
- **Controls:** UI play/pause, reset, speed slider (if applicable), maybe a dropdown to switch between modes (if you build a hybrid).
- **Responsive:** Canvas scales down on mobile; controls reflow.
- **No external dependencies** – pure JS, optionally using the existing `<canvas>` or SVG.
- **README note:** Briefly document what the demo does and how to extend it.

### Deliverables
- `playground.html` with full markup, canvas or SVG, and JS.
- Minimal styling to make it look intentional (colour palette from the site, rounded buttons, etc.).
- Optional `assets/js/playground.js` (or inline script).
- Update `assets/css/style.css` if new utility classes are needed.

### Evaluation criteria
- Functional correctness (algorithm sorts correctly, game runs, etc.).
- Visual appeal and integration with the site’s design language.
- Clean, commented code.
- No `console` errors in console.
- Works across modern browsers (Chrome, Firefox, Safari).

---

## Coordination notes
- All three agents should work **in parallel** but avoid touching each other’s files unless necessary (e.g., Agent 1 may update `style.css`; Agents 2 & 3 may also add to `style.css` – keep changes scoped).
- After each agent finishes, run `npm run build` (or `node scripts/build-blog.js`) to regenerate the blog/search index, then visually inspect the site in a browser.
- Use the existing `assets/js/script.js` for any glue code; keep new scripts modular.
- When in doubt, create a new `.js` file (e.g., `projects-filter.js`, `playground.js`) and import/embed it at the bottom of the respective HTML.

---
*End of swarm‑worker specification.*