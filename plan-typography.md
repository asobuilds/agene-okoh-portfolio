# Typography & Visual Scale Plan — Hero Section & Badges

## Overview
This plan addresses five key areas of the hero section typography and layout to improve visual balance, readability, and spacing.

---

## 1. Text Alignment — Center `.hero-content`

**Problem:** Hero text is pushed too far left, creating a one-sided feel.

**Solution:** Add `max-width` and `margin: 0 auto` to `.hero-content` so it centers horizontally within the hero.

**CSS changes** (style.css, after line 143 `.hero` declaration):

```css
.hero-content {
  max-width: 800px;
  margin: 0 auto;
}
```

**HTML changes:** None needed — `.hero-content` already wraps the text elements in `index.html:23`.

**Verification:** Open the page and confirm the hero text block is horizontally centered with balanced width, not hugging the left edge.

---

## 2. Badges/Icons — Reduce Size to Small Neat Pills

**Problem:** `.status-badge` and `.tag` are too large with excessive padding/gap.

**CSS changes** (style.css, lines 119–122):

```css
/* Status badge — smaller, tighter pill */
.status-badge {
  font-size: 0.68rem;      /* was 0.82rem */
  padding: 4px 10px;       /* was 6px 14px */
  border-radius: 999px;    /* keep */
}

/* Tag — smaller pill */
.tag {
  font-size: 0.62rem;      /* was 0.72rem */
  padding: 3px 8px;        /* was 4px 10px */
  border-radius: 6px;      /* keep */
}
```

**SVG icon size** (style.css line 117): The CTA button SVG inherits `font-size: 0.95rem` from `.btn`. No change needed unless the icon appears too large — if so, reduce to `14px` via `.btn svg { width: 14px; height: 14px; }`.

**Verification:** Badges appear as compact pills with tight padding; tag chips wrap cleanly at smaller widths; CTA arrow icon scales proportionally with the button.

---

## 3. Typography — Responsive Headline & Constrained Subhead

**Headline:** Already uses `clamp(2rem, 5vw, 3.25rem)` — no change needed. This gives ~32px at base, growing to ~52px on wide screens. Keep as-is.

**Subheadline:** Already has `max-width: 600px` and `clamp(1rem, 1.3vw, 1.2rem)` — no change needed. The `max-width: 600px` combined with the centered `.hero-content` will keep the subhead from being too wide.

**Verification:** Resize the browser window — headline scales smoothly within the clamp range; subhead stays within 600px max and wraps appropriately.

---

## 4. Hero Background — Simple Clean Gradient

**Problem:** Current hero uses solid `#0a0a0f` background. If there's an image overlay that's too complex, simplify it.

**CSS changes** (style.css, line 141 `.hero` background):

```css
.hero {
  /* Keep the dark base */
  background: #0a0a0f;
  
  /* Add a simple dark gradient from left to right for text readability */
  background: linear-gradient(90deg, #0a0a0f 0%, #1a1a24 100%);
  
  /* Ensure background covers the hero area */
  background-size: cover;
  background-position: center;
}
```

**Note:** The existing `background: #0a0a0f` on line 141 will be replaced by the linear-gradient. The gradient darkens from left to right, improving text readability while keeping the hero image (if any) visible underneath.

**Verification:** Hero has a smooth left-to-right dark gradient; text remains legible; the underlying image/color is visible but muted.

---

## 5. Layout — Consistent Vertical Spacing

**Problem:** Vertical spacing between nav, headline, subhead, and buttons is inconsistent ("scanty" feel).

**CSS changes** (style.css, hero section):

```css
.hero h1 {
  font-size: clamp(2rem, 5vw, 3.25rem);
  color: #ffffff;
  margin-bottom: 24px;    /* was 20px — increased for consistent rhythm */
  line-height: 1.15;
}

.hero .hero-sub {
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  margin-bottom: 40px;   /* was 32px — increased for consistent spacing */
  min-height: 1.8em;
}

.hero .hero-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: #4ade80;
  margin-bottom: 24px;   /* was 16px — increased for consistent rhythm */
  gap: 8px;
}

.hero .hero-ctas {
  display: flex;
  gap: 16px;             /* was 14px — slightly tighter CTA gap */
  flex-wrap: wrap;
  margin-bottom: 24px;   /* was 0 — added bottom margin to separate from subhead */
}
```

**Note:** The `.hero` already has `padding: 120px 0 80px` (desktop). The vertical spacing above (top padding) and below (bottom padding) remains. The changes above adjust the spacing *between* the internal elements so they have a consistent rhythm.

**Verification:** Count the pixel gaps between elements vertically — eyebrow → h1 → subhead → CTA buttons should be roughly equal (24px–40px range). On narrow screens, spacing reduces via existing media queries but maintains proportional rhythm.

---

## Summary of All Changes

| Area | CSS Property | Change |
|---|---|---|
| `.hero-content` | `max-width` + `margin` | `max-width: 800px; margin: 0 auto;` |
| `.status-badge` | `font-size` `padding` | `0.68rem`; `4px 10px` |
| `.tag` | `font-size` `padding` | `0.62rem`; `3px 8px` |
| `.hero h1` | `margin-bottom` | `24px` (was 20px) |
| `.hero .hero-sub` | `margin-bottom` | `40px` (was 32px) |
| `.hero .hero-eyebrow` | `margin-bottom` | `24px` (was 16px) |
| `.hero .hero-ctas` | `gap` `margin-bottom` | `16px`; `24px` (was 0) |
| `.hero` | `background` | `linear-gradient(90deg, #0a0a0f 0%, #1a1a24 100%)` with `background-size: cover; background-position: center;` |

**HTML:** No structural changes needed. All modifications are CSS-only.

**Verification steps:**
1. Page loads with centered hero text block (max-width 800px, auto margin).
2. Badges/tags appear as small compact pills with tight padding.
3. Headline scales responsively via `clamp()`; subhead respects 600px max-width.
4. Hero background has simple dark gradient left-to-right; text is readable.
5. Vertical gaps between hero elements are consistent (≈24–40px rhythm).