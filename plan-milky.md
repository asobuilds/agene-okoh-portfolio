# Milky Background Hero Plan

## Overview
Replace the CSS background-image with a soft milky grey `#f5f5f5`, and place the portrait as an `<img>` tag at its original size on the right side. Text sits on the left with fade-in animations. Scroll blur applies to the portrait only.

---

## 1. HTML Structure Changes

**File:** `index.html`, lines 21-37 (hero section)

**Remove:** Any existing structural divs that position text via absolute positioning or grid if they'll be replaced by simpler layout.

**Add inside `.hero` (after `.hero-overlay`):**
```html
<!-- Portrait on the right -->
<img src="assets/images/home-new.jpg" class="hero-portrait" alt="Agene Okoh">
```

**Keep:** The existing text structure inside `.container` → `.hero-content`:
- `.hero-eyebrow` — tagline line
- `<h1>` with `.accent` span for gradient color
- `.hero-sub` — subtitle with `.typing-text` span
- `.hero-ctas` — CTA buttons

**Resulting HTML structure (inside `<section class="hero">`):**
```html
<section class="hero">
  <div class="hero-overlay"></div>
  <!-- NEW: Portrait image on the right -->
  <img src="assets/images/home-new.jpg" class="hero-portrait" alt="Agene Okoh">
  <div class="container">
    <div class="hero-content">
      <div class="hero-eyebrow">🟢 Available for Q1/Q2 Projects · Remote Worldwide</div>
      <h1>I build <span class="gradient">AI-native</span> products that ship fast and scale without drama—for founders who need results, not promises.</h1>
      <p class="hero-sub"><span class="typing-text"></span></p>
      <div class="hero-ctas">
        <a href="contact.html" class="btn btn-primary">Hire Me
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <a href="projects.html" class="btn btn-secondary">Explore Projects</a>
      </div>
    </div>
  </div>
</section>
```

**Key points:**
- The `<img class="hero-portrait">` is placed **after** `.hero-overlay` but **before** `.container`, so it appears on the right side (controlled by CSS positioning).
- The text content inside `.container` → `.hero-content` remains unchanged except the headline now uses `<span class="gradient">AI-native</span>` for the gradient accent.
- No other HTML structural changes needed.

---

## 2. CSS `.hero` — Milky Background

**File:** `assets/css/style.css`, `.hero` rule (currently lines 135-146)

**New `.hero` rules:**

```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 120px 0 80px;
}
```

**Changes explained:**

| Property | New Value | Reason |
|---|---|---|
| `background-image` | `removed` | No more CSS background-image; the portrait is an `<img>` tag |
| `background-color` | `#f5f5f5` | Soft milky grey that covers the entire viewport |
| `position` | `relative` | stacking context for the portrait and text |
| `width` | `100%` | Full viewport width |
| `min-height` | `100vh` | Keeps the hero at full viewport height (already present) |
| `padding` | `120px 0 80px` (unchanged) | Vertical spacing for the hero section |

**Result:** The entire hero section has a soft milky grey background (`#f5f5f5`) with no image. The portrait appears as an `<img>` tag positioned on the right side via CSS.

---

## 3. The Portrait Image — `<img>` Tag & Original Size

**File:** `index.html` — add `<img>` tag (see HTML Structure above)

**File:** `assets/css/style.css`, `.hero-portrait` rule (NEW — add after `.hero` rule)

**New `.hero-portrait` rules:**

```css
.hero-portrait {
  height: 90vh;
  width: auto;
  object-fit: contain;
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
}
```

**Changes explained:**

| Property | Value | Reason |
|---|---|---|
| `height` | `90vh` | Image height is 90% of viewport height — natural size fitting within the page |
| `width` | `auto` | Width scales automatically based on the image's aspect ratio; never forced to a fixed width |
| `object-fit` | `contain` | Ensures the entire portrait is visible without cropping; letterboxing may occur if aspect ratio differs, but the full face/body remains visible |
| `position` | `absolute` | Positions the image relative to the `.hero` container |
| `right` | `0` | Sticks the image to the right edge of the hero |
| `bottom` | `0` | Sticks the image to the bottom of the hero so it doesn't overlap the text area vertically |
| `z-index` | `1` | Below the text (`z-index: 2`) but above any base layers |

**Why `height: 90vh` and `bottom: 0`?**
- The image is constrained to 90% of the viewport height so it doesn't tower over the text.
- `bottom: 0` pins it to the bottom of the hero, keeping the top area free for the eyebrow/headline text.
- `object-fit: contain` + `width: auto` ensures the **entire portrait** is seen at its natural size — no zooming in, no cropping. If the image is portrait-oriented, letterboxing (horizontal bars) may appear, but the subject's face remains fully visible.

---

## 4. Text & Layout — Left Side

**File:** `assets/css/style.css`, `.hero .container` and `.hero-content` rules

**New `.hero .container` rules:**

```css
.hero .container {
  position: relative;
  z-index: 2;
  max-width: 600px;
}
```

**Changes explained:**
- `position: relative` — positions the container within the hero flow (no more `absolute` positioning that fought with the portrait)
- `z-index: 2` — above the portrait (`z-index: 1`) and above the background color
- `max-width: 600px` — constrains the text block to a readable width on the milky background

**New `.hero-content` rules (plain, no extra styling needed beyond existing):**

```css
.hero-content {
  max-width: 800px;
  margin: 0 auto;
}
```

**Wait — re-evaluating layout:** Since the portrait is now absolutely positioned on the right (`right: 0; bottom: 0;`) with `height: 90vh`, the text container needs to be relatively positioned and not overlap it. Let's use a simpler approach:

**.hero .container** should be relatively positioned and constrain text width:

```css
.hero .container {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}
```

And **.hero-content** can keep its existing centering:

```css
.hero-content {
  max-width: 800px;
  margin: 0 auto;
}
```

But wait — if both `.container` and `.hero-content` have `margin: 0 auto`, they'll both center. Let's simplify: the `.container` is the main text wrapper, and we'll give it `max-width: 600px` and relative positioning. The `.hero-content` inside can keep its max-width 800px or we can remove it for simplicity.

**Simpler approach per the plan:**
- `.hero .container` gets `position: relative; z-index: 2; max-width: 600px;` — this is the text block on the left
- Remove `margin: 0 auto` from `.hero-content` or keep it; the container's max-width will limit the text area

Actually, let's follow the plan exactly:
- **`.hero .container`**: `position: relative; z-index: 2; max-width: 600px;` — the left-side text block
- No `margin: 0 auto` needed since the hero background is full-width milky grey, and the container just needs to not exceed 600px wide
- Text inside will naturally align left/center depending on other rules

**.hero-content**: Keep `max-width: 800px; margin: 0 auto;` or remove if redundant. Since `.container` already limits width to 600px, `.hero-content` inside it can be simple:

```css
.hero-content {
  padding: 20px;
}
```

**Better approach:** Let's keep it simple. The plan says:
- Give text `max-width: 600px`, `position: relative; z-index: 2;`
- That's `.hero .container`

So:
```css
.hero .container {
  position: relative;
  z-index: 2;
  max-width: 600px;
}
```

And `.hero-content` can stay as-is or be simplified. Since the plan doesn't mention `.hero-content` changes specifically, I'll keep it but ensure it doesn't conflict.

**.hero-content**:
```css
.hero-content {
  max-width: 800px;
  margin: 0 auto;
}
```
This centers the content block, but since `.container` has `max-width: 600px`, the actual text area will be at most 600px wide (constrained by the container). The 800px is just a max on the inner div, which is fine.

**.hero-eyebrow, h1, .hero-sub, .hero-ctas** keep their existing font sizes and colors, now visible against `#f5f5f5` milky background instead of the previous image/texture.

**Text colors:** Already `#111111` for headline, `rgba(255,255,255,0.9)` for sub-head, `#4ade80` for eyebrow — all readable on milky grey. The gradient accent on "AI-native" via `.gradient` span still works.

---

## 5. Scroll Blur — Portrait Image

**File:** `assets/js/script.js`

**Goal:** Apply blur to `.hero-portrait` as the user scrolls down, so the portrait gradually blurs into the milky background.

**Implementation:**

Add this scroll blur logic to `script.js` (or ensure it's there):

```javascript
/* ============ HERO PORTRAIT SCROLL BLUR ============ */
const portraitEl = document.querySelector('.hero-portrait');
if (portraitEl) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        // Blur increases from 0 to 12px over 400px of scroll
        const blurVal = Math.min((scrollY / 400) * 12, 12);
        portraitEl.style.filter = `blur(${blurVal}px)`;
      });
      ticking = true;
    }
  }, { passive: true });
}
```

**How it works:**
- `portraitEl` targets the `<img class="hero-portrait">` element.
- On every scroll, `requestAnimationFrame` throttles the update.
- `blurVal` = `Math.min((scrollY / 400) * 12, 12)` — starts at 0, reaches 12px after 400px of scrolling, then caps at 12px.
- `portraitEl.style.filter = \`blur(${blurVal}px)\`` applies the blur directly to the image.
- `passive: true` — allows the browser to optimize scroll performance.
- The milky background (`#f5f5f5`) shows through as the portrait blurs, creating a gentle transition effect.

**Why this works:**
- The blur only affects the portrait image, not the text or background color.
- As the user scrolls down, the portrait slowly fades into soft focus, drawing attention to the text on the left.
- When the user scrolls back up, the blur decreases (the animation is reversible because it's based on current `scrollY`).
- The milky background remains crisp and consistent throughout.

**Alternative: If scroll blur was previously on `.hero` (the background), remove it** since the background is now a solid milky color — no need to blur a solid color. The blur should only be on the portrait image.

---

## 6. Verification Steps

1. **Milky background** — The entire hero section has `background-color: #f5f5f5`; no image, no gradients, no card backgrounds. It's a flat, soft milky grey covering 100% of the viewport.
2. **Portrait at original size** — `<img class="hero-portrait">` with `height: 90vh; width: auto; object-fit: contain; position: absolute; right: 0; bottom: 0;` — the entire portrait is visible at its natural dimensions, no zooming/cropping. It sits on the right bottom edge.
3. **Text on the left** — `.hero .container` with `max-width: 600px; position: relative; z-index: 2;` — dark text (`#111111`, `rgba(255,255,255,0.9)`, `#4ade80`) is highly readable against the milky `#f5f5f5` background.
4. **Gradient accent** — "AI-native" in the headline has the gradient span effect (`linear-gradient(to right, #2563eb, #06b6d4)` with `-webkit-background-clip: text; color: transparent;`).
5. **Fade-in animations** — on page load, the eyebrow, headline, sub-head, and CTA buttons each fade in up with staggered 0.1s delays (same keyframes and animation rules as the previous plan).
6. **Scroll blur** — as the user scrolls down, `.hero-portrait` gradually blurs (0px → 12px over 400px of scroll). The text and milky background remain sharp. Scrolling up reverses the blur.
7. **Build succeeds** — `npm run build` completes, generating `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.xml`.

---

## Summary of All Changes

| Area | Change |
|------|--------|
| **HTML** (`index.html`) | Add `<img src="assets/images/home-new.jpg" class="hero-portrait" alt="Agene Okoh">` inside `.hero` (after `.hero-overlay`, before `.container`); keep existing text structure; update headline to use `<span class="gradient">AI-native</span>` |
| **`.hero`** | `background-color: #f5f5f5` (milky grey); `removed: background-image, background-size, background-position, background-attachment, background-repeat`; `position: relative; width: 100%; min-height: 100vh; padding: 120px 0 80px` |
| **`.hero-portrait`** | **NEW** rule: `height: 90vh; width: auto; object-fit: contain; position: absolute; right: 0; bottom: 0; z-index: 1;` — portrait at original size on right bottom |
| **`.hero .container`** | `position: relative; z-index: 2; max-width: 600px;` — left-side text block, no absolute positioning that fights the portrait |
| **`.hero-content`** | Keep `max-width: 800px; margin: 0 auto;` (or simplify) — centers text within the 600px constraint |
| **Gradient accent** | `.hero h1 .gradient` — `linear-gradient(to right, #2563eb, #06b6d4)`; `-webkit-background-clip: text;`; `color: transparent;` on "AI-native" |
| **Text colors** | `#111111` for headline, `rgba(255,255,255,0.9)` for sub-head, `#4ade80` for eyebrow — all readable on `#f5f5f5` |
| **Fade-in animations** | `@keyframes fade-in-up` with staggered `animation-delay` on `.hero-eyebrow`, `h1`, `.hero-sub`, `.hero-ctas .btn` |
| **Scroll blur** | New JS in `script.js`: `.hero-portrait` blurs 0→12px over 400px scroll; text and background remain sharp |
| **No CSS background-image** on `.hero` | The portrait is purely an `<img>` tag; the hero has a solid milky grey background |

---

## Next Steps

1. **Apply CSS changes** to `assets/css/style.css`:
   - `.hero` — replace background properties with `#f5f5f5` only
   - Add `.hero-portrait` rule
   - Simplify `.hero .container` to `position: relative; z-index: 2; max-width: 600px;`
   - Keep gradient accent CSS (`.hero h1 .gradient`)
   - Keep text color values (`#111111`, etc.)
   - Keep fade-in keyframes and animations
   - Add portrait scroll blur JS (or ensure it's there)
2. **Update HTML** in `index.html`:
   - Add `<img class="hero-portrait">` tag
   - Update headline to use `<span class="gradient">AI-native</span>`
3. **Run `npm run build`** and verify success.
4. **Open the page** and confirm:
   - Entire hero is milky grey `#f5f5f5` — no image, no gradient, no card
   - Portrait `<img>` is on the right bottom, at natural size (no zoom), fully visible
   - Text on the left is readable with dark colors and gradient accent
   - Fade-in animations play on page load
   - Scroll down → portrait gradually blurs; text stays sharp
   - Build completes successfully