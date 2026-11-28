# Plan: Unified Blurred Image Background (`plan-bg-color.md`)

## Overview
Create a hero section where the entire screen background is a blurred version of `home-new.jpg`, seamlessly tinted with the dark theme, while a sharp portrait remains on the right side. A gradient on the left keeps text readable.

## Steps

### 1. Layer 1 – Full‑screen blurred background
- **`.hero`** rules:
  - `background-image: url('../images/home-new.jpg');`
  - `background-size: cover;`
  - `background-position: center;`
  - `background-repeat: no-repeat;`
  - `min-height: 100vh;`
  - `position: relative;` (ensure stacking context for pseudo‑element)
- **`::before` pseudo‑element** on `.hero`:
  - `content: "";`
  - `position: absolute; inset: 0;`
  - `filter: blur(20px);`
  - `opacity: 0.6;`
  - `z-index: -1;` (behind content but above page)
  - This layer supplies the blurred, colour‑rich base across the whole viewport.

### 2. Layer 2 – Sharp portrait on the right
- Keep an `<img>` tag inside `.hero` (or a sharp background) that displays the portrait at its natural size.
- **`.hero-img`** rules (add if using an `<img>`):
  - `width: 100%;`
  - `height: auto;`
  - `max-height: 90vh;`
  - `object-fit: contain;`
  - `border-radius: 20px;`
  - `position: absolute; right: 0; top: 50%; transform: translateY(-50%);`
  - `z-index: 2;` (above the blurred layer, below text)
- In **`index.html`**, add `<img src="assets/images/home-new.jpg" class="hero-img" alt="Agene Okoh">` inside the `.hero` section, positioned after the overlay or inside the container as needed.

### 3. Gradient for text readability
- **`.hero-overlay`** (or a new `.hero-gradient`):
  - `position: absolute; inset: 0;`
  - `background: linear-gradient(to right, rgba(10,10,15,0.9) 0%, rgba(10,10,15,0) 100%);`
  - `z-index: 3;` (above overlay but below text, or adjust as needed)
  - This gradient darkens the left side where the text sits, letting the blurred image colours bleed through.

### 4. Text container
- **`.hero .container`** stays on the left:
  - `position: relative; z-index: 4; max-width: 650px; margin: 0 auto; padding: 40px 20px; color: #fff;`
  - Ensure `text-shadow` or adequate contrast if needed.

## Verification
- Entire page background shows the image’s colour tone (blurred).
- Right side has a crisp, un‑zoomed portrait (`object-fit: contain`).
- Left‑hand text is highly readable thanks to the gradient overlay.
- No solid black areas; the dark theme colour bleeds from the blurred image.