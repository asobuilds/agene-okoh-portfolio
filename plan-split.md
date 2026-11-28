# Implementation Plan: Split Hero Layout & Dark Mode Nav Fix

## Overview
This plan outlines the steps to transition the hero section from a full-width background image layout to a modern two-column split layout (text on left, image on right), and to fix navigation link readability in dark mode.

---

## Detailed Step-by-Step Implementation Plan

### Step 1: Hero Layout (`index.html` & `assets/css/style.css`)
- **HTML (`index.html`)**:
  - Restructure the `.hero` section container and inner content so that `.hero` contains a wrapper grid or container holding two distinct columns:
    - **Left Column**: Contains the text container (eyebrow, `<h1>`, `.hero-sub`, `.hero-ctas`).
    - **Right Column**: Contains the hero image (`<img src="assets/images/home-new.jpg" alt="Agene Okoh" class="hero-image">`).
- **CSS (`assets/css/style.css`)**:
  - Remove `background-image`, `background-attachment`, `background-size`, `background-position`, and `text-shadow` properties from `.hero`.
  - Convert `.hero` or its inner container into a CSS Grid:
    ```css
    .hero {
      position: relative;
      width: 100%;
      min-height: calc(100vh - 80px);
      display: flex;
      align-items: center;
      padding: 120px 0 80px;
      background: #0a0a0f;
      color: #ffffff;
    }
    .hero .container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      align-items: center;
    }
    ```

### Step 2: Image Styling (`assets/css/style.css`)
- **CSS Rules for `.hero-image`**:
  - Apply styling to ensure the right-column image is responsive, beautifully framed, and visually polished:
    ```css
    .hero-image {
      width: 100%;
      max-height: 520px;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08);
    }
    ```

### Step 3: Mobile View (`assets/css/style.css`)
- **Media Query (`@media (max-width: 768px)`)**:
  - Adjust grid template columns to single-column stacking (`1fr`), placing text above the image:
    ```css
    @media (max-width: 768px) {
      .hero .container {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .hero {
        padding: 100px 0 60px;
      }
    }
    ```

### Step 4: Navbar Fix (`assets/css/style.css`)
- **Dark Mode `--text-muted` Update**:
  - Update the dark mode variable definition for `--text-muted` in `[data-theme="dark"]` to `#e4e4e7` (or `#f4f4f5`) so navigation links are crisp, highly readable, and maintain excellent contrast against the dark background:
    ```css
    [data-theme="dark"] {
      --text-muted: #e4e4e7;
    }
    ```

### Step 5: Background Consistency (`assets/css/style.css`)
- **Background Alignment**:
  - Ensure `.hero` background is set explicitly to `#0a0a0f` (matching the Bento grid below and overall dark theme palette) without conflicting gradient overlays or fixed background attachments.
