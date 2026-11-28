# Implementation Plan: Hero & Bento Grid Redesign (v2)

This plan outlines the exact step-by-step changes required to transform the hero section and bento grid according to the specifications in `recon-hero-v2.md`.

---

## Step 1: Hero Section Redesign (`index.html` & `assets/css/style.css`)

### 1.1 HTML Structure (`index.html`)
- Remove the entire `.terminal-hero` container (header with dots/tab title, and body).
- Replace with a full-bleed `.hero-full-bleed` section (or update `.hero` class) utilizing background image `assets/images/profile.jpg`.
- Content inside:
  - Availability badge (e.g. `🟢 Available for Q1/Q2 Projects · Remote Worldwide`)
  - Headline (`<h1>`) with accent text (`<span class="accent">AI-native products...</span>`)
  - Subtitle / typing text (`<p class="hero-sub"><span class="typing-text"></span></p>`)
  - CTAs (`.terminal-ctas` or `.hero-ctas` with Hire Me & Explore Projects buttons).

### 1.2 CSS Styling (`assets/css/style.css`)
- Target `.hero` or `.hero-full-bleed`:
  - `background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('assets/images/profile.jpg');`
  - `background-size: cover;`
  - `background-position: center;`
  - `color: #ffffff;`
  - Padding, border-radius, min-height / height structure suitable for a full-bleed immersive hero.
- Typography & Fallbacks:
  - Ensure all text elements inherit/use white color (`color: #ffffff;` or `var(--text-white, #fff)`).
  - Add `text-shadow: 0 2px 4px rgba(0,0,0,0.5);` as fallback for readability over background image.
  - Use `clamp()` for font sizes and spacing.

---

## Step 2: Bento Grid Redesign (`index.html` & `assets/css/style.css`)

### 2.1 CSS Card Restructuring (`assets/css/style.css`)
- Modify `.bento-card` styles:
  - Remove `border`, `background-color` (or set `background: transparent` / clean surface styling without heavy borders/shadows), and `box-shadow` from all grid tiles.
  - Tiles are cleanly defined by their distinct content (images, large typography, metrics, and subtle card backdrops if needed for readability).
- Specific Tile Variations:
  - **Tile 1 (Featured Project / Large):** Add edge-to-edge project screenshot using `object-fit: cover`.
  - **Tile 2 (Tech Stack / Small):** Styled with bold, large typography for the core stack.
  - **Tile 3 (Location & Status / Small):** Clean layout highlighting availability.
  - **Tile 4 (Latest Writing / Wide):** Clean banner layout for recent essay.

---

## Step 3: Mobile Breakpoints & Responsiveness (`assets/css/style.css`)

### 3.1 Media Queries (`@media (max-width: 768px)` and smaller)
- Hero Section:
  - Update `background-position: top center;` on screens `< 768px` to ensure the profile headshot frames correctly.
- Bento Grid:
  - Ensure grid stacks to a single column (`grid-template-columns: 1fr;`) on mobile screens `< 768px`.
- Typography:
  - Maintain `clamp()` throughout hero and bento grid typography for fluid scaling across mobile viewports (e.g. 640px, 480px).

---

## Step 4: Verification
- Run local static server or review changes in browser.
- Check build script (`npm run build`) to ensure search index and static outputs remain intact.
- Perform health check before final delivery.
