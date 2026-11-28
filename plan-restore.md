# Restore Background Image Plan

## Overview
Restore the hero section with the portrait as a CSS background-image (contain, right center), milky grey fill, text on left with gradient accent, and scroll blur on the background.

---

## 1. Restore Background — CSS `.hero` Rule

**File:** `assets/css/style.css`, `.hero` rule (currently lines 135-141)

**New `.hero` rules:**

```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: contain;
  background-position: right center;
  background-repeat: no-repeat;
  background-color: #f4f4f4;
  padding: 120px 0 80px;
}
```

**Changes explained:**

| Property | New Value | Reason |
|---|---|---|
| `background-image` | `url('../images/home-new.jpg')` | Restores the portrait as the hero background |
| `background-size` | `contain` | Ensures the entire portrait is visible at natural size — no zooming, no cropping |
| `background-position` | `right center` | Places the portrait on the right side of the screen |
| `background-repeat` | `no-repeat` | Prevents the image from tiling |
| `background-color` | `#f4f4f4` | Soft milky grey that fills the left side and any uncovered space, seamlessly extending the image's light tone |
| `min-height` | `100vh` | Keeps the hero at full viewport height (was already present) |
| `position` | `relative` | stacking context for the `::before` overlay and text container |
| `width` | `100%` | Full viewport width |
| `padding` | `120px 0 80px` (unchanged) | Vertical spacing for the hero section |

**Result:** The portrait image is placed on the right side, fully visible (zoomed out via `contain`), with a milky grey `#f4f4f4` filling the left side and any space not covered by the image.

---

## 2. Text — Left Side, Dark, Gradient Accent

**File:** `assets/css/style.css`, `.hero .container` and text rules

**New `.hero .container` rules:**

```css
.hero .container {
  position: relative;
  z-index: 2;
  max-width: 50%;
  margin-left: auto;
  margin-right: auto;
  color: #111111;
}
```

**Changes explained:**
- `position: relative` — positions the container within the hero flow
- `z-index: 2` — above the `::before` overlay (`z-index: 1`) and below any floating elements
- `max-width: 50%` — constrains the text block to half the viewport width, preventing it from overlapping the image on the right and ensuring a balanced layout
- `margin-left: auto; margin-right: auto` — centers the container within the hero
- `color: #111111` — dark text color for high contrast against the milky grey background

**Text color values (already set elsewhere in the CSS, kept as-is):**
- `.hero h1` — `color: #111111` (dark headline)
- `.hero h1 .gradient` — gradient accent on "AI-native": `linear-gradient(to right, #2563eb, #06b6d4)` with `-webkit-background-clip: text; color: transparent;`
- `.hero .hero-sub` — `color: rgba(255,255,255,0.9)` (lightened white for readability)
- `.hero .hero-eyebrow` — `color: #4ade80` (Apple UI green)

**Headline HTML (already updated in previous plan):**
```html
<h1>I build <span class="gradient">AI-native</span> products that ship fast and scale without drama—for founders who need results, not promises.</h1>
```
- "AI-native" is wrapped in `<span class="gradient">` for the gradient accent effect
- "products" and the rest are plain `#111111` text

**Fade-in animations** (already present from previous plan):
- `@keyframes fade-in-up` with staggered `animation-delay` on `.hero-eyebrow`, `h1`, `.hero-sub`, `.hero-ctas .btn`

---

## 3. Scroll Blur — Keep on `.hero` Section

**File:** `assets/js/script.js`

**Existing scroll blur logic** (from the previous plan, lines 206-220 in script.js):
```javascript
const portraitEl = document.querySelector('.hero-portrait');
if (portraitEl) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const blurVal = Math.min((scrollY / 400) * 12, 12);
        portraitEl.style.filter = `blur(${blurVal}px)`;
      });
      ticking = true;
    }
  }, { passive: true });
}
```

**Adjustment for this plan:**
- The blur target changes from `.hero-portrait` (which doesn't exist in this plan — the image is a CSS background) to `.hero` (the background container).
- The blur applies to the `.hero` element's `filter` property, gently blurring the background image as the user scrolls.
- The text (inside `.hero .container` with `z-index: 2`) remains sharp and un-blurred.

**New/adjusted scroll blur code:**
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
- `heroEl.style.filter = \`blur(${blurVal}px)\`` applies the blur to the `.hero` element.
- Since `.hero` has the background-image (`background-size: contain; background-position: right center;`), the blur affects the background image.
- The text container (`z-index: 2`) sits on top and remains crisp — it is not affected by the parent's filter in most browsers when using `background-attachment: fixed` and `position: relative` layouts.
- The milky grey `background-color: #f4f4f4` shows through as the image blurs, creating a gentle transition effect.
- `passive: true` — allows the browser to optimize scroll performance.

**Note:** If the `.hero-portrait` element was previously being blurred (from the earlier plan), remove or comment out that logic since the image is now a CSS background, not an `<img>` tag.

---

## Verification Steps

1. **Background restored** — `.hero` has `background-image: url('../images/home-new.jpg'); background-size: contain; background-position: right center; background-color: #f4f4f4; min-height: 100vh;`
2. **Image zoomed out** — `background-size: contain` ensures the entire portrait is at natural size, no cropping or zooming.
3. **Image on right** — `background-position: right center` places the portrait on the right side.
4. **Milky grey left** — `background-color: #f4f4f4` fills the left side and any uncovered space; seamless extension of the image's light tone.
5. **Text on left** — `.hero .container` with `max-width: 50%; position: relative; z-index: 2; color: #111111;` — dark text, balanced width.
6. **Gradient accent** — "AI-native" in the headline has the gradient span effect.
7. **Scroll blur** — `.hero` gently blurs 0→12px over 400px of scroll; text remains sharp.
8. **Build succeeds** — `npm run build` completes, generating all files.

---

## Summary of All Changes

| Area | Change |
|------|--------|
| **`.hero` CSS** | `background-image: url('../images/home-new.jpg')`; `background-size: contain`; `background-position: right center`; `background-repeat: no-repeat`; `background-color: #f4f4f4`; `min-height: 100vh`; `position: relative`; `padding: 120px 0 80px` |
| **`.hero .container`** | `position: relative; z-index: 2; max-width: 50%; margin-left: auto; margin-right: auto; color: #111111` — text on left, 50% width, dark, centered |
| **`.hero h1 .gradient`** | `linear-gradient(to right, #2563eb, #06b6d4)`; `-webkit-background-clip: text;`; `color: transparent;` on "AI-native" |
| **Headline HTML** | `<h1>I build <span class="gradient">AI-native</span> products that ship fast and scale without drama—for founders who need results, not promises.</h1>` |
| **Scroll blur** | New/adjusted JS: targets `.hero` element, blurs 0→12px over 400px scroll; text stays sharp |
| **`.hero::before`** | Kept from previous — subtle `rgba(255,255,255,0.02)` left fade (optional, for text readability) |
| **Fade-in animations** | Already present from previous plan — staggered fade-in-up on text elements |

---

## Next Steps

1. **Apply CSS changes** to `assets/css/style.css`:
   - Replace `.hero` rule with the new background properties
   - Simplify `.hero .container` to relative positioning, 50% max-width, dark color
   - Keep `.hero h1 .gradient` for the accent
   - Keep text color values
   - Adjust or keep scroll blur targeting `.hero`
   - Keep `.hero::before` if desired (very subtle left fade)
2. **Ensure headline HTML** in `index.html` uses `<span class="gradient">AI-native</span>`
3. **Run `npm run build`** and confirm all generated files are updated.
4. **Open the page** and verify:
   - Portrait is on the right, fully visible (contain, no zoom), with milky grey `#f4f4f4` on the left
   - Text is on the left, 50% max width, dark `#111111`, readable
   - "AI-native" has the blue-cyan gradient accent
   - Scroll down → hero background gently blurs; text stays sharp
   - Build completes successfully