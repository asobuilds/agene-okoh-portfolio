# Implementation Plan: Glassmorphism Redesign (`plan-glass.md`)

## Objective
Transform the portfolio design to a polished glassmorphism aesthetic with a dark solid base, modern frosted glass content cards/containers, and a striking hero section featuring `home-new.jpg` with a smooth left-heavy dark gradient overlay.

---

## Implementation Steps

### Step 1: Update Hero Background & Overlay in `assets/css/style.css`
- **File:** `assets/css/style.css`
- **Target selector:** `.hero`
- **Changes:**
  - Update `background-image` to combine the left-heavy dark gradient overlay with `home-new.jpg`:
    ```css
    background-image: linear-gradient(to right, rgba(10, 10, 15, 0.95) 0%, rgba(10, 10, 15, 0.7) 50%, rgba(10, 10, 15, 0.3) 100%), url('../images/home-new.jpg');
    ```
  - Ensure background sizing and positioning rules are set:
    ```css
    background-size: cover;
    background-position: center top;
    ```

### Step 2: Set Dark Body Background & Remove Section Backgrounds
- **File:** `assets/css/style.css`
- **Target selector:** `body` and `.section` / general section styles
- **Changes:**
  - Set `body` background to dark solid color: `#0a0a0f`.
  - Ensure sections do not have conflicting solid background fills (`background: transparent` or remove explicit section background colors so the body dark background shines through).

### Step 3: Implement Glassmorphism on Content Containers & Cards
- **File:** `assets/css/style.css`
- **Target selectors:** Bento cards (`.bento-card`, `.bento-large`, `.bento-small`, `.bento-wide`), service cards, project cards, metric cards, and other content containers.
- **Changes:**
  - Apply glass effect rules:
    ```css
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 20px;
    ```
  - Add hover states where appropriate (e.g., slightly increased opacity or border highlight).

### Step 4: Ensure High-Contrast Typography & Accessibility
- **File:** `assets/css/style.css` and template HTML files if needed
- **Changes:**
  - Ensure headings and primary text use `#ffffff`.
  - Ensure secondary text/subtitles use `#a1a1aa` (zinc-400) for high contrast against the dark background and frosted glass cards.

---
