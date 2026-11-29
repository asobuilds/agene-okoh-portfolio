# Features Restructuring Plan

## Overview
Remove visual noise from sections below the hero, create a clean dark layout with a proof strip, a single featured project card, a secondary bento row, and scroll reveal animations.

---

## 1. Remove Visual Noise
**Goal:** Remove all heavy card backgrounds, `backdrop-filter`, `box-shadow`, and `border-radius` from sections below the hero. The page should be clean, dark (`#0a0a0f`), and content-first.

**Sections affected and changes:**

| Section | Current CSS (noise) | New CSS (clean) |
|---|---|---|
| **Metrics** (`.metrics-section` + `.metric-card`) | `background: rgba(255,255,255,0.03)`; `backdrop-filter: blur(16px)`; `box-shadow: var(--shadow-sm)` | `background: #0a0a0f`; `box-shadow: none`; `border: none` |
| **Services** (`.service-card`) | Same glassmorphism as metrics | `background: #0a0a0f`; `backdrop-filter: none`; `box-shadow: none`; `border: none` |
| **Projects** (`.project-card`) | `backdrop-filter: blur(16px)` + `box-shadow` | `background: #0a0a0f`; `box-shadow: none`; `border: none` |
| **Testimonials** (`.testimonial-card`) | Glassmorphism card | `background: #0a0a0f`; `border: none`; `border-radius: 0` |
| **CTA** (`.card.cuta-banner`) | `linear-gradient(135deg, var(--accent-soft), var(--success-soft))` + `backdrop-filter` | `background: #0a0a0f`; `border: none` |

**Implementation:** Globally reset card-style rules to transparent/dark-only, then selectively re-apply only to the new featured card structure.

---

## 2. Proof Strip — Immediately Below Hero

**File:** `index.html` (after hero section, before bento grid)

**Add this HTML snippet:**
```html
<!-- Proof Strip -->
<section class="feature-strip">
  <div class="container">
    <p class="strip-text">5+ Production Apps · Python · Go · React · 100% Uptime</p>
  </div>
</section>
```

**New CSS rules** (`.feature-strip` + `.strip-text`):

```css
.feature-strip {
  padding: 16px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.strip-text {
  font-size: 0.85rem;
  color: #666;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin: 0;
}
```

**Why this works:** A thin, centered strip with key metrics provides immediate context without the visual weight of cards. The subtle border borders help it feel like a deliberate section break, not an afterthought.

---

## 3. Featured Project Card

**HTML** (immediately below the proof strip, inside the featured area):

```html
<!-- Featured Project -->
<article class="featured-project">
  <div>
    <h3>Cut API latency by 40%</h3>
    <p>For a rural Nigerian healthcare client, we optimized database queries and introduced connection pooling, reducing response times by 40% and enabling 2x more patient consultations per hour.</p>
  </div>
</article>
```

**CSS** (`.featured-project` + styling):

```css
.featured-project {
  background: transparent;
  border-left: 4px solid #3b82f6;
  padding: 24px 0;
  margin: 32px 0;
}
.featured-project h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
}
.featured-project p {
  font-size: 0.95rem;
  color: #aaa;
  line-height: 1.5;
  margin: 0;
}
```

**Why this works:** A subtle `border-left` accent provides visual focus without a full card background. Transparent background lets the dark page show through, keeping the layout airy. The headline + context format is scannable and outcome-oriented.

---

## 4. Secondary Bento Row

**HTML** (below the featured project, as a 2-column row):

```html
<!-- Secondary Bento Row -->
<div class="bento-row">
  <div>
    <h4 style="font-size: 1.25rem; color: #fff;">Tech Stack</h4>
    <div style="font-size: 1.5rem; font-weight: 800; margin: 12px 0;">Python · Go · React · Vercel</div>
    <p style="color: #666;">Building high-performance systems and intelligent full-stack products.</p>
  </div>
  <div>
    <h4 style="font-size: 1.25rem; color: #fff;">Latest Writing</h4>
    <a href="blog/index.html" style="color: #3b82f6; text-decoration: none;"> Browse posts →</a>
  </div>
</div>
```

**CSS** (`.bento-row` + styling):

```css
.bento-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin: 40px 0;
}
@media (max-width: 768px) {
  .bento-row {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
.bento-row h4 {
  font-size: 1.25rem;
  color: #fff;
  margin: 0 0 12px 0;
}
.bento-row p {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
}
.bento-row a {
  color: #3b82f6;
  text-decoration: none;
}
```

**Why this works:** A 2-column row (stacking on mobile) provides quick info bites without the visual weight of full cards. Large typography and subtle colors keep it readable and modern.

---

## 5. Scroll Reveal Animations

**CSS** (add keyframes and `animation-timeline`):

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Preferred syntax */
@supports (animation-timeline: view()) {
  .feature-strip,
  .featured-project,
  .bento-row > div {
    animation-timeline: view();
    animation-range: entry;
  }
}
.feature-strip,
.featured-project,
.bento-row > div {
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: var(--animation-delay, 0s);
}
```

**HTML implementation** (add `animation-delay` to each section):

```html
<!-- Proof Strip -->
<section class="feature-strip" style="--animation-delay: 0s;">
...

<!-- Featured Project -->
<article class="featured-project" style="--animation-delay: 0.2s;">
...

<!-- Secondary Bento Row -->
<div class="bento-row">
  <div style="--animation-delay: 0.4s;">...</div>
  <div style="--animation-delay: 0.5s;">...</div>
</div>
```

**Fallback** (for browsers without `animation-timeline: view()` support): The standard `animation: fadeInUp 0.8s ease-out forwards` with `animation-delay` still works—the `@supports` block is just an enhancement that ensures the animation only applies when the browser supports the preferred method, but content remains visible either way.

**Why this works:** `animation-timeline: view()` ties the animation progress to the viewport scroll position, creating a natural reveal as sections scroll into view. The `@supports` fallback ensures graceful degradation—if the browser doesn't support it, the standard animation still plays, so content is never hidden.

---

## Summary of All Changes

| Area | Change |
|------|--------|
| **Visual Noise Removal** | Remove `backdrop-filter`, `box-shadow`, `rgba` backgrounds from all sections below hero; reset to `background: #0a0a0f`; `border: none`; `border-radius: 0` |
| **Proof Strip** | Add `<section class="feature-strip">` with key metrics; thin borders; small typography |
| **Featured Project** | Add `<article class="featured-project">` with headline + context; `border-left: 4px solid #3b82f6` accent; transparent background |
| **Secondary Bento Row** | Add `.bento-row` with 2-column grid (stack on mobile); large typography; no card boxes |
| **Scroll Reveal** | Add `@keyframes fadeInUp`; `animation-timeline: view()` with `@supports` fallback; `animation` with `animation-delay` on each section |
| **Animations** | `fadeInUp` from `transform: translateY(20px)` to `transform: translateY(0)` with `ease-out` |

---

## Next Steps

1. **Apply CSS changes** to `assets/css/style.css`:
   - Remove all glassmorphism/card styling from sections below hero
   - Add `.feature-strip`, `.featured-project`, `.bento-row` CSS rules
   - Add `fadeInUp` keyframes and animation delays
   - Add `@supports` fallback for `animation-timeline: view()`
2. **Update HTML** in `index.html`:
   - Add proof strip markup after hero
   - Add featured project markup
   - Add secondary bento row markup
   - Add `animation-delay` inline styles
3. **Run `npm run build`** and confirm all generated files are updated.
4. **Verify the layout** is clean, modern, and highly readable—no glassmorphism, dark page, proof strip, featured card, 2-column row, and smooth scroll reveal animations.