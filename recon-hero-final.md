# Hero Section Reconciliation Report

**File inspected:** `/home/asobuild/agene-okoh-portfolio/assets/css/style.css`
**HTML file inspected:** `/home/asobuild/agene-okoh-portfolio/index.html`
**JS file inspected:** `/home/asobuild/agene-okoh-portfolio/assets/js/script.js`

---

## 1. CSS Rules — `.hero`

**Location:** `assets/css/style.css`, lines 135–142

```css
.hero {
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: cover;        /* line 138 */
  background-position: center;   /* line 139 */
  background-repeat: no-repeat;  /* line 140 */
  position: relative;            /* line 141 */
}
```

- **background-image**: `url('../images/home-new.jpg')` (line 137)
- **background-size**: `cover` (line 138)
- **background-position**: `center` (line 139)
- **background-repeat**: `no-repeat` (line 140)
- No `background-color` set directly on `.hero`
- No gradient on `.hero`
- No `filter: blur` on `.hero` directly (blur is applied via `::before`)
- No `::before`/`::after` pseudo-elements **on `.hero` itself** — the `::before` is a child pseudo-element (see below)

---

## 2. CSS Rules — `.hero::before` (pseudo-element)

**Location:** `assets/css/style.css`, lines 143–153

```css
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('../images/home-new.jpg');   /* line 147 */
  background-size: cover;                            /* line 148 */
  background-position: center;                       /* line 149 */
  filter: blur(20px);                                /* line 150 */
  opacity: 0.6;                                      /* line 151 */
  z-index: -1;                                       /* line 152 */
}
```

- **content**: `""` (line 144)
- **position**: `absolute` (line 145)
- **inset**: `0` (line 146)
- **background-image**: `url('../images/home-new.jpg')` — **same image as `.hero` background** (line 147)
- **background-size**: `cover` (line 148)
- **background-position**: `center` (line 149)
- **filter: blur(20px)** (line 150)
- **opacity**: `0.6` (line 151)
- **z-index**: `-1` (line 152)

---

## 3. CSS Rules — `.hero-overlay`

**Location:** `assets/css/style.css`, lines 154–160

```css
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(10, 10, 15, 1) 0%, rgba(10, 10, 15, 0.9) 45%, rgba(10, 10, 15, 0) 100%);  /* line 157 */
  z-index: 1;                                        /* line 158 */
  pointer-events: none;
}
```

- **background**: `linear-gradient(to right, rgba(10, 10, 15, 1) 0%, rgba(10, 10, 15, 0.9) 45%, rgba(10, 10, 15, 0) 100%)` (line 157)
- **position**: `absolute` (line 155)
- **z-index**: `1` (line 158)

---

## 4. CSS Rules — `.hero-img`

**Location:** `assets/css/style.css`, lines 161–172

```css
.hero-img {
  width: 100%;           /* line 162 */
  height: auto;          /* line 163 */
  max-height: 90vh;      /* line 164 */
  object-fit: contain;   /* line 165 */
  border-radius: 20px;   /* line 166 */
  position: absolute;    /* line 167 */
  right: 0;              /* line 168 */
  top: 50%;              /* line 169 */
  transform: translateY(-50%); /* line 170 */
  z-index: 2;            /* line 171 */
}
```

- **object-fit**: `contain` (line 165)
- **position**: `absolute` (line 167)
- **width**: `100%` (line 162)
- **height**: `auto` (line 163)
- **max-height**: `90vh` (line 164)
- **border-radius**: `20px` (line 166)
- **right**: `0` (line 168)
- **top**: `50%` (line 169)
- **transform**: `translateY(-50%)` (line 170)
- **z-index**: `2` (line 171)

---

## 5. HTML Structure Inside `<section class="hero">`

**Location:** `index.html`, lines 21–37

```html
<section class="hero">
  <div class="hero-overlay"></div>              <!-- line 22 -->
  <img src="assets/images/home-new.jpg" class="hero-img" alt="Agene Okoh" />  <!-- line 23 -->
  <div class="container">                       <!-- line 24 -->
    <div class="hero-content">                  <!-- line 25 -->
      <div class="hero-eyebrow">🟢 Available for Q1/Q2 Projects · Remote Worldwide</div>  <!-- line 26 -->
      <h1>I engineer <span class="accent">AI-native products</span> that ship—no theatre, just results.</h1>  <!-- line 27 -->
      <p class="hero-sub"><span class="typing-text"></span></p>                                          <!-- line 28 -->
      <div class="hero-ctas">                                                 <!-- line 29 -->
        <a href="contact.html" class="btn btn-primary">Hire Me
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>                                                                    <!-- line 31 -->
        <a href="projects.html" class="btn btn-secondary">Explore Projects</a>                                <!-- line 33 -->
      </div>                                                                    <!-- line 34 -->
    </div>                                                                    <!-- line 35 -->
  </div>                                                                      <!-- line 36 -->
</section>                                                                      <!-- line 37 -->
```

**Structure breakdown:**

- **`.hero-overlay`** (line 22): empty div, `position: absolute; inset: 0; z-index: 1` — provides a dark gradient overlay over the hero image.
- **`<img class="hero-img">`** (line 23): `src="assets/images/home-new.jpg"`, `alt="Agene Okoh"` — the hero portrait image, `position: absolute; right: 0; top: 50%; transform: translateY(-50%); z-index: 2`.
- **`.container`** (line 24): `position: absolute; left: 6%; top: 50%; transform: translateY(-50%); max-width: 650px; z-index: 2` — contains all the hero text content.
  - **`.hero-content`** (line 25): wrapper for the textual content.
    - **`.hero-eyebrow`** (line 26): tagline line.
    - **`h1`** (line 27): main headline with `<span class="accent">` for color accent.
    - **`.hero-sub`** (line 28): subtitle with `<span class="typing-text">` for the typing animation effect.
    - **`.hero-ctas`** (line 29): call-to-action buttons — "Hire Me" (primary) and "Explore Projects" (secondary).

**Note:** There is **no** `<div class="hero-media">` in the HTML. The image element `<img class="hero-img">` serves as the media element.

---

## 6. Scroll Blur Logic in `assets/js/script.js`

**Location:** `assets/js/script.js`, lines 262–277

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
      ticking = false;
    }
  }, { passive: true });
}
```

- **Target**: `.hero` element
- **Blur formula**: `Math.min((scrollY / 400) * 12, 12)` — blur increases from 0px to 12px as the user scrolls down 400px.
- **Effect applied**: `heroEl.style.filter = \`blur(${blurVal}px)\``
- **Passive scroll listener**: `{ passive: true }`

---

## 7. Current "Broken" State Summary

The hero section suffers from **redundant and conflicting image implementations**, creating a broken visual state:

### Issues identified:

1. **Triple-layered hero image**:
   - `.hero` sets `background-image: url('../images/home-new.jpg')` with `background-size: cover` (line 137–138 of CSS).
   - `.hero::before` **duplicates the same image** with `filter: blur(20px)` and `opacity: 0.6` (lines 147–151 of CSS), sitting at `z-index: -1`.
   - `<img class="hero-img">` (line 23 of HTML) **yet again displays the same image** with `object-fit: contain`, `max-height: 90vh`, `position: absolute; right: 0; top: 50%; transform: translateY(-50%)`, `z-index: 2`.

   **Result**: Three rendering layers of the same photograph — background, blurred pseudo-element overlay, and an absolute-positioned img element. This creates visual confusion and unnecessary rendering overhead.

2. **Conflicting `object-fit` values**:
   - `.hero` background uses `background-size: cover` (crops to fill).
   - `.hero-img` uses `object-fit: contain` (preserves aspect ratio, may letterbox).
   - The img is `max-height: 90vh; width: 100%`, which combined with `object-fit: contain` will leave vertical whitespace at the top/bottom if the image aspect ratio differs from the viewport.

3. **Double blur effect**:
   - The `::before` pseudo-element already applies `filter: blur(20px)`.
   - The JS scroll blur (lines 262–277) adds a **dynamic** `blur(${blurVal}px)` on `.hero` itself, where `blurVal` ranges from 0 to 12px.
   - This means the hero image is blurred **both statically** (via `::before` at 20px) **and dynamically** (via JS scroll blur up to 12px), potentially causing a muddy or over-blended appearance.

4. **No `background-color` fallback**:
   - Neither `.hero` nor `.hero::before` sets an explicit `background-color`. If the image fails to load, the hero area will be transparent (or show the body color `#0a0a0f`), which may not be the intended design.

5. **HTML `/ CSS mismatch**:
   - The HTML contains an `<img class="hero-img">` that is redundant since the background image is already set on `.hero` via CSS.
   - If the intent was to have the img as the primary hero visual, the `.hero` `background-image` should be removed — or vice versa.

### Recommendation:

Choose **one** image delivery method for the hero:

- **Option A (background-only)**: Remove `::before` pseudo-element and `<img class="hero-img">`; keep `.hero { background-image: url(...); background-size: cover; background-position: center; }`. Remove the scroll blur JS or modify it to blur the `::before` instead.
- **Option B (img-only)**: Remove `.hero { background-image ... }` and `::before`; keep `<img class="hero-img">` as the sole visual. Adjust `.hero-img` sizes/positioning as needed.
- **Option C (separated layers)**: If the design requires a blurred background overlay *plus* a foreground img, ensure the blur levels are distinct and not overlapping — e.g., have `::before` at a fixed low opacity/blur, and the scroll blur on `.hero` complement rather than duplicate it.
