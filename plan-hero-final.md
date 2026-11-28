# Hero Section Plan — Unified Background & Scroll Blur

## Overview
Redesign the hero section to use **one unified background image** (`home-new.jpg`) with a blurred ambient overlay, a smaller contained image on the right, and seamless text overlay. Remove the redundant `<img class="hero-img">` and fix conflicting blur layers.

---

## 1. HTML Structure Changes

**File:** `index.html`, lines 21–37

- **Remove** the `<img class="hero-img">` tag entirely (line 23):
  ```html
  <!-- DELETE this line -->
  <img src="assets/images/home-new.jpg" class="hero-img" alt="Agene Okoh" />
  ```
- Keep the rest of the structure intact:
  ```html
  <section class="hero">
    <div class="hero-overlay"></div>
    <div class="container">
      <div class="hero-content">
        ...
      </div>
    </div>
  </section>
  ```

---

## 2. CSS Changes

### 2.1 `.hero` (lines 135–142)
**Current:**
```css
.hero {
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}
```

**New:**
```css
.hero {
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: contain;      /* zoomed out, smaller than original */
  background-position: right center;  /* image on the right side */
  background-repeat: no-repeat;
  position: relative;
}
```

---

### 2.2 `.hero::before` (lines 143–153)
**Current:**
```css
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('../images/home-new.jpg');
  background-size: cover;
  background-position: center;
  filter: blur(20px);
  opacity: 0.6;
  z-index: -1;
}
```

**New — fill entire screen with blurred ambient colors:**
```css
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('../images/home-new.jpg');
  background-size: cover;        /* cover entire screen */
  background-position: center;
  filter: blur(40px);            /* heavy blur for ambient effect */
  opacity: 0.5;                  /* semi-transparent to let background show through */
  z-index: -1;
}
```

---

### 2.3 `.hero-overlay` (lines 154–172)
**Current — dark gradient:**
```css
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(10, 10, 15, 1) 0%, rgba(10, 10, 15, 0.9) 45%, rgba(10, 10, 15, 0) 100%);
  z-index: 1;
  pointer-events: none;
}
```

**New — subtle soft gradient for text readability only:**
```css
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(10,10,15,0.8) 0%, transparent 100%);
  z-index: 1;
  pointer-events: none;
}
```
- **Purpose:** Only enough tint to make left-side text readable, not a hard black block.
- Applied on `.hero-overlay` so it sits above `::before` but below `.hero` content.

---

### 2.4 Remove `.hero-img` CSS (lines 161–172)
Delete the entire `.hero-img` rule set since the image is now a background-only element:
```css
.hero-img {
  width: 100%;
  height: auto;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 20px;
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}
```
*No longer needed — the hero image is delivered via `.hero` background and `::before`.*

---

## 3. JS Adjustments — Scroll Blur

**File:** `assets/js/script.js`, lines 262–277

**Current:** Applies `filter: blur(${blurVal}px)` directly on `.hero`, where blurVal ranges 0–12px.

**Keep the scroll blur logic** but ensure it complements (not duplicates) the fixed `blur(40px)` on `::before`.

**New approach:** The scroll blur on `.hero` adds a dynamic, subtle blur that fades in as the user scrolls. Since `::before` already has a fixed `blur(40px)`, the scroll blur of up to 12px adds a light dynamic layer on top, creating a combined effect that feels natural — the fixed blur provides ambient consistency, and the scroll blur responds to user movement.

```javascript
/* ============ HERO SCROLL BLUR ============ */
const heroEl = document.querySelector('.hero');
if (heroEl) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const blurVal = Math.min((scrollY / 400) * 12, 12);
        heroEl.style.filter = `blur(${blurVal}px)`;
      });
      ticking = true;  /* was false — prevent duplicate rAF calls */
    }
  }, { passive: true });
}
```
- **Why this works:** The `::before` fixed blur (40px) always provides the ambient base. The scroll blur (0–12px) gently increases as the user scrolls, making the hero feel like it’s softly fading back into focus. The two blurs combine additively but the fixed 40px dominates, so the effect complements rather than duplicates.

---

## 4. Visual Layering (Bottom to Top)

| Layer | Element | Description |
|------|---------|-------------|
| 1 | `.hero` background | `background-size: contain; background-position: right center;` — smaller image on the right |
| 2 | `.hero::before` | `background-size: cover; filter: blur(40px); opacity: 0.5;` — full-screen blurred ambient colors |
| 3 | `.hero-overlay` | `linear-gradient(to right, rgba(10,10,15,0.8) 0%, transparent 100%)` — subtle tint for text readability |
| 4 | `.hero` content | Text, CTA buttons, etc. — sits on the left over the blurred ambient background |
| 5 | (Removed) `.hero-img` | Absolute-positioned img — **removed** |

---

## 5. Summary of Changes

| Item | Change |
|------|--------|
| **HTML** | Remove `<img class="hero-img">` from inside `.hero` |
| **`.hero`** | `background-size: contain`; `background-position: right center` |
| **`.hero::before`** | `background-size: cover`; `filter: blur(40px)`; `opacity: 0.5` |
| **`.hero-overlay`** | Gradient softened to `linear-gradient(to right, rgba(10,10,15,0.8) 0%, transparent 100%)` |
| **`.hero-img` CSS** | Deleted entirely |
| **JS scroll blur** | Kept as-is; complements the fixed `::before` blur rather than duplicating it |
| **No black voids** | `::before` covers entire screen with blurred image ambients |
| **One unified image** | Single `home-new.jpg` delivered via `.hero` background + `::before` — no redundant `<img>` |