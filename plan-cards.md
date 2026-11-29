# Features Cards Plan

## Overview
Restructure testimonial and writing grids, update footer aesthetics, and add responsive grid animations.

---

## 1. Testimonial Grid

**File:** `index.html` — Add `.testimonial-card` wrapper around each testimonial

**HTML change** ( testimonial section, lines 317-348 ):
- Wrap each `.testimonial-card` in a containing div with class `.testimonial-card`

**New CSS rules** (style.css — add after existing card rules):

```css
/* Testimonial Grid */
.testimonials-grid {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 32px;
  transition: all 0.3s ease;
}
.testimonial-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}
.testimonial-card .testimonial-quote {
  font-size: 1.1rem;
  color: #fff;
  line-height: 1.65;
  margin-bottom: 24px;
}
.testimonial-card .testimonial-attrib {
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  gap: 16px;
}
.testimonial-card .testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--success));
  color: #fff;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 1.2rem;
}
.testimonial-card .testimonial-name {
  font-weight: 600;
  font-size: 1rem;
  color: #fff;
}
.testimonial-card .testimonial-role {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 4px;
}
```

---

## 2. Latest Writing Grid

**File:** `index.html` — Apply `.writing-card` to blog post cards

**HTML change** (writing section, adjust existing `.project-card` → `.writing-card`):
- Replace `.project-card` class with `.writing-card` on blog post links

**New CSS rules** (style.css):

```css
.writing-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 28px;
  transition: all 0.3s ease;
}
.writing-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.writing-card .section-eyebrow {
  margin-bottom: 6px;
}
.writing-card h3 {
  font-size: 1.25rem;
  color: #fff;
  margin: 12px 0 8px 0;
}
.writing-card p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
}
.writing-card a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 500;
}
.writing-card a:hover {
  color: var(--accent-hover);
}
```

---

## 3. Footer Aesthetics

**File:** `style.css` — `#site-footer` rules

**CSS changes:**
```css
#site-footer {
  background: #050505;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 48px 24px;
  margin-top: 80px;
}
#site-footer .footer-inner {
  text-align: center;
}
#site-footer .footer-links a,
#site-footer .footer-links a:hover {
  color: #666;
  margin: 0 16px;
  transition: color 0.2s ease;
}
#site-footer .footer-links a:hover {
  color: var(--accent);
}
```

**Why this works:** The distinct dark footer (`#050505`) separates it from the main page background (`#0a0a0f`). The thin top border creates a clean visual break. Centered text with moderate spacing ensures readability and aesthetic balance.

---

## 4. Responsive Grid

**All grid sections** (testimonials, writing, bento rows) use:
```css
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 24px;
```

**Media query for < 768px:**
```css
@media (max-width: 768px) {
  .testimonials-grid,
  .writing-grid,
  .bento-row {
    grid-template-columns: 1fr;
  }
}
```

---

## Summary of All Changes

| Area | Change |
|------|--------|
| **Testimonial Grid** | `.testimonial-card` with `background: rgba(255,255,255,0.03)`, `border: 1px solid rgba(255,255,255,0.1)`, `border-radius: 20px`, hover effects |
| **Latest Writing** | `.writing-card` with identical styling; links as buttons with hover effects |
| **Footer** | `#050505` background, `border-top: 1px solid rgba(255,255,255,0.1)`, centered text, improved spacing |
| **Grid Responsiveness** | `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` with `<768px: 1fr` fallback |
| **Animations** | `fadeInUp` with `animation-timeline: view()` and `@supports` fallback |

---

## Next Steps

1. **Apply CSS changes** to `assets/css/style.css`:
   - Add `.testimonial-grid`, `.testimonial-card`, `.writing-card` rules
   - Add footer `#050505` styling with border
   - Add `fadeInUp` keyframes and animation delays
   - Add responsive grid fallback
2. **Update HTML** in `index.html`:
   - Add `.testimonial-card` wrappers around testimonials
   - Add `.writing-card` classes to blog post links
   - Add footer markup if not present
   - Add `animation-delay` inline styles
3. **Run `npm run build`** and confirm all generated files are updated.
4. **Verify the layout** is clean, modern, and the footer is distinct from the main page.