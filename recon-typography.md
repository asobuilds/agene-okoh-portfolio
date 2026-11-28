# Typography & Visual Scale Recon — Hero Section & Badges

**Source files inspected**
- `index.html` (lines 21‑36) – Hero markup
- `assets/css/style.css` (lines 135‑200, 119‑121, 439‑473) – Corresponding CSS

---

## 1. `.hero` section

| Property | Value | Line |
|---|---|---|
| `position` | `relative` | 136 |
| `width` | `100%` | 137 |
| `min-height` | `100vh` | 138 |
| `display` | `flex` | 139 |
| `align-items` | `center` | 140 |
| `background` | `#0a0a0f` | 141 |
| `color` | `#ffffff` | 142 |
| `padding` | `120px 0 80px` (top / right / bottom / left) | 143 |

**Responsive padding reductions**
- At `max-width: 768px`: `padding: 100px 0 60px` (line 195)
- At `max-width: 480px`: `padding: 40px 0 24px` (line 442)

**Container layout**
- `.hero .container` uses a 2‑column grid with `gap: 40px` (lines 145‑150)
- On `max-width: 768px` the grid becomes 1‑column with `gap: 32px` (line 191)

---

## 2. `.hero-content` text elements

| Element | Property | Value | Line |
|---|---|---|---|
| `h1` (`.hero h1`) | `font-size` | `clamp(2rem, 5vw, 3.25rem)` | 152 |
| | `color` | `#ffffff` | 153 |
| | `margin-bottom` | `20px` | 154 |
| | `line-height` | `1.15` | 155 |
| `hero-sub` (`.hero .hero-sub`) | `font-size` | `clamp(1rem, 1.3vw, 1.2rem)` | 161 |
| | `color` | `rgba(255, 255, 255, 0.9)` | 162 |
| | `max-width` | `600px` | 163 |
| | `margin-bottom` | `32px` | 164 |
| | `min-height` | `1.8em` | 165 |
| `hero-eyebrow` (`.hero .hero-eyebrow`) | `font-family` | `var(--font-mono)` | 168 |
| | `font-size` | `0.85rem` | 169 |
| | `color` | `#4ade80` | 170 |
| | `margin-bottom` | `16px` | 171 |
| | `gap` (inline‑flex) | `8px` | 174 |
| `hero-ctas` (`.hero .hero-ctas`) | `display` | `flex` | 177 |
| | `gap` | `14px` | 178 |
| | `flex-wrap` | `wrap` | 179 |
| | `margin-bottom` | `0` | 181 |

**Icon (SVG) inside `.hero .btn-primary`** (line 29 of index.html)
- The `<svg>` has `viewBox="0 0 24 24"` and `stroke-width="2"` – no explicit `font-size`; size is inherited from the button’s `font-size: 0.95rem` (btn base, line 110) and `padding: 12px 22px`.

---

## 3. Badges & icon typography (relevant CSS)

| Selector | Property | Value | Line |
|---|---|---|---|
| `.status-badge` | `font-size` | `0.82rem` | 119 |
| | `padding` | `6px 14px` | 119 |
| | `border-radius` | `999px` (full‑circle) | 119 |
| | `color` | `var(--success)` | 119 |
| | `background` | `var(--success-soft)` | 119 |
| `.tag` | `font-size` | `0.72rem` | 121 |
| | `font-family` | `var(--font-mono)` | 121 |
| | `padding` | `4px 10px` | 121 |
| | `border-radius` | `6px` | 121 |
| | `color` | `var(--accent)` | 121 |
| | `background` | `var(--accent-soft)` | 121 |
| `.floating-badge` (defined but hidden ≤768px) | `font-size` | `0.75rem` | 896 |
| | `padding` | `8px 14px` | 893 |
| | `border-radius` | `999px` | 894 |

**Note:** The hero itself uses the emoji `🟢` inside `.hero .hero-eyebrow` (index.html line 24). The eyebrow’s `font-size: 0.85rem` (style.css line 169) controls the emoji’s rendered size.

---

## 4. Summary of key measurements

- **Hero text scaling** is fully responsive via `clamp()`:
  - Heading: `clamp(2rem, 5vw, 3.25rem)` → ~32px at base, grows to ~52px on wide screens.
  - Sub‑heading: `clamp(1rem, 1.3vw, 1.2rem)` → ~16px–19px range.
  - Eyebrow (emoji line): fixed `0.85rem` ≈ 13–14px.
- **Maximum content width** for the sub‑heading is hard‑coded at `600px` (`.hero .hero-sub`).
- **Horizontal padding** around the hero shrinks from `120px` (desktop) → `100px` (tablet) → `40px` (phone), while vertical padding follows `120px 0 80px` → `100px 0 60px` → `40px 0 24px`.
- **Badge / tag** sizes are deliberately smaller than body copy:
  - `.status-badge` at `0.82rem` (≈13px) with generous `6px 14px` padding.
  - `.tag` at `0.72rem` (≈11.5px) with `4px 10px` padding.
- **SVG icons** inside CTA buttons inherit the button’s `font-size: 0.95rem` (base btn), so the arrow/spark icons appear roughly 15–16px high.

---
*Compiled on Sat Nov 28 2026 from the live repository at `/home/asobuild/agene-okoh-portfolio`.*
