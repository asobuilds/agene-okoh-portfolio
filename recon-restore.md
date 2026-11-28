# Hero Section Inspection — agene-okoh-portfolio

## Confirmation: `<img>` tags removed from `.hero`

**Confirmed**: No `<img>` tags exist within the `.hero` section HTML. The hero section contains only textual and interactive elements (eyebrow, headline, subtitle, CTA buttons), with no image markup.

> **Note**: A `.hero-image` CSS rule exists in `style.css` (lines 206–212) with `width`, `max-height`, `object-fit`, `border-radius`, and `box-shadow` properties, but there is no corresponding `<img>` element in the hero HTML. This rule appears to be legacy or unused styling.

---

## HTML Structure Inside `.hero`

```html
<!-- lines 21–36 of index.html -->
<section class="hero">
  <div class="hero-overlay"></div>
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

Key internal elements:
- `.hero-overlay` — decorative overlay `div`
- `.hero-eyebrow` — tagline with emoji
- `h1` with nested `<span class="gradient">` for multi-color text
- `p.hero-sub` with `<span class="typing-text">` for animated cursor effect
- `.hero-ctas` — CTA button group (primary + secondary)

---

## `.hero` CSS Rules (exact property values)

**Location**: `assets/css/style.css` lines 135–141

```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 120px 0 80px;
}
```

- `position: relative` — establishes positioning context for `::before`
- `width: 100%` — full viewport width
- `min-height: 100vh` — minimum full viewport height
- `background-color: #f5f5f5` — light gray background
- `padding: 120px 0 80px` — top/Bottom padding: 120px / 80px, horizontal: 0

---

## `.hero::before` Pseudo-Element (exact values)

**Location**: `assets/css/style.css` lines 151–160

```css
.hero::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 50%;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.02) 0%, transparent 100%);
  z-index: 1;
}
```

- `content: ""` — empty content, used as a pure decorative layer
- `position: absolute` — positioned relative to `.hero`
- `left: 0; top: 0; bottom: 0` — stretches full height of `.hero`
- `width: 50%` — covers left half of the hero
- Gradient: left side semi-transparent white (`rgba(255,255,255,0.02)`) fading to transparent
- `z-index: 1` — sits beneath `.hero-content` (z-index: 2 from `.hero .container`)

---

## JS Scroll Blur Logic

**Location**: `assets/js/script.js` lines 206–220

```javascript
/* ============ HERO PORTRAIT SCROLL BLUR ============ */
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

**Behavior**:
- Listens for `scroll` events on `window` with `{ passive: true }`
- Throttles using `requestAnimationFrame` + `ticking` flag (60fps cap)
- Computes blur value: `(scrollY / 400) * 12`, capped at 12px
- Applies `filter: blur(${blurVal}px)` to the target element
- Intended to blur a `.hero-portrait` `<img>` element as the user scrolls

**Important**: The `.hero-portrait` element is **not present** in the current `.hero` HTML markup (it was likely removed along with the associated `<img>` tag). The JavaScript code still references it but will `querySelector` return `null`, so the logic is effectively inert until the portrait element is restored or the selector is updated.

---

## Summary

| Aspect | Status |
|---|---|
| `<img>` tags in `.hero` | **Removed** — none present |
| `.hero::before` pseudo-element | Active — left-gradient overlay |
| `.hero-image` CSS rule | Present but unused (no matching `<img>`) |
| `.hero-portrait` JS target | Missing from HTML — scroll blur logic inert |
| JS scroll blur logic | Functional in code, but no target element |

**File written to**: `/home/asobuild/agene-okoh-portfolio/recon-restore.md`
