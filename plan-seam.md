# Seamless Background Hero Plan

## Overview
Remove the solid milky grey background color and instead use a fully seamless approach: a blurred version of the image covers the entire screen, with the sharp portrait on the right side, and text on the left with gradient accent.

---

## 1. Remove Hard Color — `.hero` background-color

**File:** `assets/css/style.css`, `.hero` rule

**New `.hero` rules — remove `background-color`:**

```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: cover;
  background-position: right center;
  background-repeat: no-repeat;
  padding: 120px 0 80px;
}
```

**Changes explained:**
- `background-color: #f4f4f4` **removed** — the solid milky grey that created the hard seam is gone.
- `background-image`, `background-size`, `background-position`, `background-repeat` kept as-is — the image now covers the full viewport.
- `padding` kept unchanged.

**Result:** The hero no longer has a forced solid color; the image’s own texture will show across the entire screen.

---

## 2. The Seamless Background — `.hero::before` Pseudo-Element

**File:** `assets/css/style.css`, add/modify `.hero::before` immediately after (or within) the `.hero` rule

**New `.hero::before` rules:**

```css
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('../images/home-new.jpg');
  background-size: cover;
  filter: blur(40px);
  opacity: 0.9;
  z-index: -1;
}
```

**Changes explained:**
- `content: ""` — creates a rectangular layer.
- `position: absolute; inset: 0` — stretches the layer to cover the entire `.hero` viewport.
- `background-image: url('../images/home-new.jpg')` — uses the **same** portrait image as the parent.
- `background-size: cover` — ensures the image covers the full viewport, same as the parent.
- `filter: blur(40px)` — heavy blur spreads the image’s wall texture across the entire screen, eliminating the hard left/right boundary.
- `opacity: 0.9` — keeps the blur slightly semi-transparent so the overall effect isn’t too dark; the image’s natural brightness comes through.
- `z-index: -1` — sits **behind** all content (the sharp portrait and the text), so it only affects the background.

**Why this works:**
- The blurred `::before` layer takes the photo’s actual wall texture and spreads it uniformly across the whole screen.
- There is no hard color boundary between left and right — the blur naturally fades the right-side portrait details into the left side, creating a seamless transition.
- `opacity: 0.9` ensures the blur doesn’t become too muddy; the image’s bright areas still illuminate the screen.
- The sharp portrait (the `<img>` tag) sits on top, untouched by the blur, preserving its crisp edges.

---

## 3. The Sharp Portrait — `<img>` Tag on the Right

**File:** `index.html`, inside `<section class="hero">`

**Add the portrait image** (if not already present — confirm it’s missing or replace any existing version):

```html
<img src="assets/images/home-new.jpg" class="hero-portrait" alt="Agene Okoh">
```

**Placement:** Place this `<img>` tag somewhere inside `.hero` but **outside** the text container, so it can be positioned on the right side. Optimal position (after `.hero-overlay`, before `.container`):

```html
<section class="hero">
  <div class="hero-overlay"></div>
  <img src="assets/images/home-new.jpg" class="hero-portrait" alt="Agene Okoh">
  <div class="container">
    ...
  </div>
</section>
```

**Why an `<img>` tag?** Using an `<img>` gives full control over sizing and positioning via CSS `object-fit` and `position`, and it’s the simplest way to have a “sharp” portrait that isn’t part of the CSS background image loop.

---

## 4. Position the Sharp Portrait — CSS `.hero-portrait`

**File:** `assets/css/style.css`, add `.hero-portrait` rule

**New `.hero-portrait` rules:**

```css
.hero-portrait {
  position: absolute;
  right: 0;
  bottom: 0;
  height: 100vh;
  width: auto;
  object-fit: contain;
  z-index: 2;
}
```

**Changes explained:**
- `position: absolute` — positions the image relative to `.hero`.
- `right: 0` — pins the image to the right edge.
- `bottom: 0` — pins the image to the bottom of the hero, keeping the top free for text.
- `height: 100vh` — the portrait spans the full viewport height; `width: auto` and `object-fit: contain` ensure the **entire portrait** is visible at its natural size without cropping. If the image is portrait-oriented, the width will adjust automatically, and horizontal letterboxing may appear, but the subject’s face will remain fully visible.
- `object-fit: contain` — critical: preserves the image’s aspect ratio and ensures no zooming/cropping.
- `z-index: 2` — sits on top of the blurred `::before` layer (`z-index: -1`) and the text container (`z-index: 2` or as needed), so the portrait is the sharpest visual element.

**Why this placement (`right: 0; bottom: 0`)?**  
- Keeps the portrait anchored to the lower-right corner, which is a common and stable layout.
- Leaves the upper-left and upper-right areas free for the overlay/gradient and text.
- The `height: 100vh` ensures the portrait always covers the full viewport height, making the blur layer’s job easier (the blur covers everything uniformly).

---

## 5. Text Visibility — Left Side, Dark, Gradient Accent

**File:** `assets/css/style.css`, `.hero .container` and text rules

**Keep/Adjust `.hero .container` rules:**

```css
.hero .container {
  position: relative;
  z-index: 2;
  max-width: 50%;
  margin-left: auto;
  margin-right: auto;
  color: #111111;
  padding: 20px;
}
```

**Changes explained:**
- `position: relative` — positions the container within the hero flow (it’s taken out of normal flow by the absolute-positioned portrait and overlay, but relative keeps it as a stacking context).
- `z-index: 2` — above the blurred `::before` (`z-index: -1`) and below/on par with the sharp portrait (`z-index: 2` — same as portrait, but portrait is `absolute` and container is `relative`, so the container’s content appears above the portrait’s bottom area depending on markup order).
- `max-width: 50%` — constrains the text block to half the viewport width, preventing it from stretching across the entire screen and ensuring a balanced layout alongside the portrait on the right.
- `margin-left: auto; margin-right: auto` — centers the container within the hero.
- `color: #111111` — dark text color for high contrast against the blurred background.
- `padding: 20px` — internal spacing so text doesn’t touch the edges of the container.

**Headline with gradient accent** (already set from previous plans):

```html
<h1>I build <span class="gradient">AI-native</span> products that ship fast and scale without drama—for founders who need results, not promises.</h1>
```

- `<span class="gradient">AI-native</span>` has the blue-cyan gradient effect.
- “products” and the rest are plain `#111111` dark text.

**Fade-in animations** (already present from earlier plans, keep as-is):

```css
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero .hero-eyebrow { animation: fade-in-up 0.6s ease-out forwards; animation-delay: 0.1s; }
.hero h1 { animation: fade-in-up 0.8s ease-out forwards; animation-delay: 0.2s; }
.hero .hero-sub { animation: fade-in-up 1s ease-out forwards; animation-delay: 0.3s; }
.hero .hero-ctas .btn { animation: fade-in-up 1s ease-out forwards; animation-delay: 0.4s; opacity: 0; }
```

**Why the text is readable:**
- The blurred `::before` layer (`filter: blur(40px); opacity: 0.9`) spreads the image’s texture uniformly, so there’s no abrupt left/right color split.
- Dark text (`#111111`) provides contrast against the blurred, generally brighter areas of the image.
- The gradient accent on “AI-native” (`linear-gradient(to right, #2563eb, #06b6d4)`) adds visual interest without affecting readability.
- `padding: 20px` on the container gives text breathing room.

---

## 6. Scroll Blur — Keep on `.hero`

**File:** `assets/js/script.js`

**Keep the existing scroll blur logic** (from the previous plan, targeting `.hero`):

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
      ticking = true;
    }
  }, { passive: true });
}
```

**Why this works:**
- The blur is applied to `.hero` element’s `filter` property.
- The blurred `::before` layer and the sharp `<img class="hero-portrait">` are both children of `.hero`, so the filter affects the entire composite background.
- The text (`z-index: 2` inside `.container`) generally isn’t affected by `filter` on the parent in most browsers, especially when the parent has `background-attachment: fixed` and the children have their own `color` properties.
- The result: as the user scrolls, the entire background (blurred portrait + seamless texture + sharp portrait) gently blurs, while the text remains crisp.

---

## Verification Steps

1. **Full-screen seamless texture** — The `::before` blurred layer (`filter: blur(40px); opacity: 0.9`) spreads the image’s wall texture across the entire viewport with no hard left/right boundary.
2. **Sharp portrait on the right** — `<img class="hero-portrait">` with `height: 100vh; width: auto; object-fit: contain; position: absolute; right: 0; bottom: 0; z-index: 2;` — the portrait is at its natural size, no zooming, anchored to the lower-right.
3. **Subtle transition** — The blurred `::before` fade from the right portrait into the left side is smooth; no solid color split.
4. **Text on the left** — `.hero .container` with `max-width: 50%; color: #111111; padding: 20px;` — dark text is readable over the blurred background.
5. **Gradient accent** — “AI-native” has the blue-cyan gradient (`linear-gradient(to right, #2563eb, #06b6d4)`) — visible but not overwhelming.
6. **Scroll blur** — `.hero` gently blurs 0→12px over 400px of scroll; text remains sharp.
7. **Build succeeds** — `npm run build` completes, generating all files.

---

## Summary of All Changes

| Area | Change |
|------|--------|
| **`.hero` CSS** | `background-color: #f4f4f4` **removed**; `background-size: cover` kept; `background-position: right center` kept; `padding: 120px 0 80px` kept |
| **`.hero::before`** | **Modified**: `background-image: url('../images/home-new.jpg')`; `background-size: cover`; `filter: blur(40px);`; `opacity: 0.9`; `z-index: -1`; `inset: 0` |
| **`.hero-portrait`** | **NEW** rule: `position: absolute; right: 0; bottom: 0; height: 100vh; width: auto; object-fit: contain; z-index: 2;` — sharp portrait at natural size on lower-right |
| **`.hero .container`** | `position: relative; z-index: 2; max-width: 50%; margin-left: auto; margin-right: auto; color: #111111; padding: 20px;` — text on left, 50% width, dark, centered, with padding |
| **Headline HTML** | `<h1>I build <span class="gradient">AI-native</span> products that ship fast and scale without drama—for founders who need results, not promises.</h1>` — gradient accent on "AI-native" |
| **JS scroll blur** | Targets `.hero` element; blurs 0→12px over 400px scroll; text stays sharp |
| **`.hero::before` (original subtle fade)** | Kept or adjusted — the new `::before` with blur dominates; the old subtle gradient can be left or removed (it’s under the blurred layer, so it’s harmless either way) |

---

## Next Steps

1. **Apply CSS changes** to `assets/css/style.css`:
   - Remove `background-color: #f4f4f4` from `.hero` (or keep it if you want, but the plan says remove it).
   - Update `.hero::before` with the blurred image overlay.
   - Add `.hero-portrait` rule.
   - Simplify `.hero .container` to relative, 50% max-width, dark color, padding.
   - Keep gradient accent CSS.
   - Keep scroll blur JS targeting `.hero`.
2. **Add `<img>` tag** to `index.html` inside `.hero` (after `.hero-overlay`, before `.container`).
3. **Update headline HTML** to use `<span class="gradient">AI-native</span>`.
4. **Run `npm run build`** and confirm all generated files are updated.
5. **Open the page** and verify:
   - The entire screen has the image’s texture with no hard seam between left and right.
   - The portrait on the right is sharp, at natural size, anchored lower-right.
   - The left side has dark, readable text with the gradient accent.
   - Scroll down → background gently blurs; text stays sharp.
   - Build completes successfully.