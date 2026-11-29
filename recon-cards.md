# Recon Cards — "What People Say"/Testimonials, Latest Writing, and Footer

## 1. "What People Say" / Testimonials Section

### HTML Structure (index.html:267–306)

```html
<section class="section container fade-in">
  <div class="section-header">
    <div class="section-eyebrow">Social proof</div>
    <h2>What People Say</h2>
    <p>Feedback from clients and collaborators I've built with.</p>
  </div>
  <div class="testimonials-grid">
    <div class="testimonial-card">
      <p class="testimonial-quote">"This is really nice honestly. Beautiful — just exactly what I had in mind and even better. God bless you. I will be inviting you to attend my webinars."</p>
      <div class="testimonial-attrib">
        <div class="testimonial-avatar">AA</div>
        <div>
          <div class="testimonial-name">Anne Abiodun</div>
          <div class="testimonial-role">Founder · LeadClear Journal</div>
        </div>
      </div>
    </div>
    <div class="testimonial-card">
      <p class="testimonial-quote">"The project is thought provoking."</p>
      <div class="testimonial-attrib">
        <div class="testimonial-avatar">F</div>
        <div>
          <div class="testimonial-name">Feneche</div>
          <div class="testimonial-role">Collaborator · My Creative Partner</div>
        </div>
      </div>
    </div>
    <div class="testimonial-card">
      <p class="testimonial-quote">"Can't wait to see it come to life."</p>
      <div class="testimonial-attrib">
        <div class="testimonial-avatar">J</div>
        <div>
          <div class="testimonial-name">Juinalegwu</div>
          <div class="testimonial-role">Collaborator · My Creative Partner</div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### CSS Rules (style.css:543–620)

| Selector | Line | Property | Value |
|---|---|---|---|
| `.testimonials-grid` | 543–547 | `display` | `grid` |
| | | `grid-template-columns` | `repeat(auto-fit, minmax(280px, 1fr))` |
| | | `gap` | `20px` |
| `.testimonial-card` | 548–559 | `display` | `flex` |
| | | `flex-direction` | `column` |
| | | `background` | `#0a0a0f` |
| | | `backdrop-filter` | `none` |
| | | `-webkit-backdrop-filter` | `none` |
| | | `border` | `1px solid rgba(255, 255, 255, 0.08)` |
| | | `border-radius` | `0` |
| | | `padding` | `28px` |
| | | `transition` | `all var(--transition)` |
| `.testimonial-card:hover` | 560–565 | `border-color` | `var(--accent)` |
| | | `background` | `rgba(255, 255, 255, 0.05)` |
| | | `box-shadow` | `none` |
| | | `transform` | `translateY(-2px)` |
| `.testimonial-card::before` | 566–576 | `content` | `"\201C"` |
| | | `position` | `absolute` |
| | | `top` | `8px` |
| | | `right` | `20px` |
| | | `font-size` | `4rem` |
| | | `line-height` | `1` |
| | | `color` | `var(--accent)` |
| | | `opacity` | `0.15` |
| | | `font-family` | `Georgia, serif` |
| `.testimonial-quote` | 577–584 | `font-size` | `1rem` |
| | | `color` | `var(--text)` |
| | | `line-height` | `1.65` |
| | | `margin-bottom` | `20px` |
| | | `flex` | `1` |
| | | `font-style` | `italic` |
| `.testimonial-attrib` | 585–591 | `padding-top` | `16px` |
| | | `border-top` | `1px solid var(--border)` |
| | | `display` | `flex` |
| | | `align-items` | `center` |
| | | `gap` | `12px` |
| `.testimonial-avatar` | 592–604 | `width` | `40px` |
| | | `height` | `40px` |
| | | `border-radius` | `50%` |
| | | `background` | `linear-gradient(135deg, var(--accent), var(--success))` |
| | | `color` | `#fff` |
| | | `display` | `grid` |
| | | `place-items` | `center` |
| | | `font-family` | `var(--font-mono)` |
| | | `font-weight` | `700` |
| | | `font-size` | `0.85rem` |
| | | `flex-shrink` | `0` |
| `.testimonial-name` | 605–610 | `font-weight` | `600` |
| | | `font-size` | `0.92rem` |
| | | `color` | `var(--text)` |
| | | `line-height` | `1.3` |
| `.testimonial-role` | 611–616 | `font-family` | `var(--font-mono)` |
| | | `font-size` | `0.75rem` |
| | | `color` | `var(--text-muted)` |
| | | `margin-top` | `2px` |

**Responsive (max-width: 480px, style.css:617–620):**
- `.testimonial-card { padding: 22px; }`
- `.testimonial-quote { font-size: 0.95rem; }`

### Structural Notes — Testimonials

- **Grid**: `repeat(auto-fit, minmax(280px, 1fr))` — responsive 1-up-to-3 cards layout. At mobile (<480px) the grid becomes 1 column via the media query.
- **backdrop-filter**: All `.testimonial-card` instances use `backdrop-filter: none`. The dark solid background (`#0a0a0f`) means the blur would have little visual effect, so this is likely intentional.
- **border-radius**: Fixed at `0` across all screen sizes. Only switches to `12px` at max-width 480px (line 723), suggesting the designer may have forgotten to update the mobile rule or intentionally removed rounding.
- **box-shadow**: Explicitly `none` on hover, with only a vertical translate (`transform: translateY(-2px)`) for lift. No drop shadow is applied at any state.
- **Missing wrapping div**: The section uses `<section class="section container fade-in">` with direct `<div class="section-header">` and `<div class="testimonials-grid">` children — no extra wrapper beyond the section/container pattern used elsewhere.
- **Layout issue**: The `::before` pseudo-element (opening quote) is positioned `absolute` with `top: 8px; right: 20px`. If content overflows or the card gets narrow on mobile, the quote character may be clipped or overlap other elements.

---

## 2. "Latest Writing" / Build Log Section

### HTML Structure (index.html:308–356)

```html
<section class="section container fade-in">
  <div class="section-header">
    <div class="section-eyebrow">Build log</div>
    <h2>Writing & Notes</h2>
    <p>Notes from building real products — architecture, lessons, and research.</p>
  </div>
  <div class="projects-grid">
    <a href="blog/map-and-territory.html" class="project-card">
      <div class="project-thumb">🗺️</div>
      <div class="project-body">
        <div class="section-eyebrow" style="margin-bottom:6px;">Essay</div>
        <h3>The Map and the Territory</h3>
        <p>Software engineering vs infrastructure — a philosophical look at where value sits in the AI era.</p>
        <span class="project-link">Read essay →</span>
      </div>
    </a>
    <a href="blog/honest-state-of-my-work.html" class="project-card">
      <div class="project-thumb">📢</div>
      <div class="project-body">
        <div class="section-eyebrow" style="margin-bottom:6px;">Build Log</div>
        <h3>The Honest State of My Work</h3>
        <p>What's shipped, what's cooking, and why real progress beats polished fiction.</p>
        <span class="project-link">Read post →</span>
      </div>
    </a>
    <a href="blog/building-my-portfolio.html" class="project-card">
      <div class="project-thumb">🎨</div>
      <div class="project-body">
        <div class="section-eyebrow" style="margin-bottom:6px;">Build Log</div>
        <h3>I Rebuilt My Portfolio From Scratch</h3>
        <p>Single page → full ecosystem. Every step, every mistake, every fix.</p>
        <span class="project-link">Read post →</span>
      </div>
    </a>
    <a href="blog/building-devcraft-career.html" class="project-card">
      <div class="project-thumb">💼</div>
      <div class="project-body">
        <div class="section-eyebrow" style="margin-bottom:6px;">Engineering</div>
        <h3>How I Built DevCraft Career</h3>
        <p>A CV builder that scans the internet for jobs and sends users the apply link.</p>
        <span class="project-link">Read post →</span>
      </div>
    </a>
  </div>
  <div style="text-align:center; margin-top: 36px;">
    <a href="blog/index.html" class="btn btn-ghost">See all writing →</a>
  </div>
</section>
```

### CSS Rules (style.css:245, 246–258)

| Selector | Line | Property | Value |
|---|---|---|---|
| `.projects-grid` | 245 | `display` | `grid` |
| | | `grid-template-columns` | `repeat(auto-fit, minmax(300px, 1fr))` |
| | | `gap` | `24px` |
| `.project-card` | 246–258 | `display` | `flex` |
| | | `flex-direction` | `column` |
| | | `background` | `#0a0a0f` |
| | | `backdrop-filter` | `none` |
| | | `-webkit-backdrop-filter` | `none` |
| | | `border` | `1px solid rgba(255, 255, 255, 0.08)` |
| | | `border-radius` | `0` |
| | | `overflow` | `hidden` |
| | | `transition` | `all var(--transition)` |
| | | `color` | `var(--text)` |
| | | `box-shadow` | `none` |
| `.project-card:hover` | 259 | `transform` | `translateY(-4px)` |
| | | `box-shadow` | `none` |
| | | `border-color` | `var(--accent)` |
| | | `background` | `rgba(255, 255, 255, 0.05)` |
| | | `color` | `var(--text)` |
| `.project-thumb` | 260 | `aspect-ratio` | `16/9` |
| | | `background` | `linear-gradient(135deg, var(--accent-soft), var(--success-soft))` |
| | | `display` | `grid` |
| | | `place-items` | `center` |
| | | `color` | `var(--accent)` |
| | | `font-size` | `2.2rem` |
| | | `border-bottom` | `1px solid var(--border)` |
| `.project-body` | 261 | `padding` | `24px` |
| | | `flex` | `1` |
| | | `display` | `flex` |
| | | `flex-direction` | `column` |
| .project-body h3 | 262 | `margin-bottom` | `8px` |
| | | `color` | `#ffffff` |
| .project-body p | 263 | `font-size` | `0.92rem` |
| | | `color` | `#a1a1aa` |
| | | `flex` | `1` |
| .project-body .project-link | 264 | `margin-top` | `18px` |
| | | `font-weight` | `600` |
| | | `font-size` | `0.9rem` |
| | | `display` | `inline-flex` |
| | | `align-items` | `center` |
| | | `gap` | `6px` |

**Responsive (max-width: 640px, style.css:720–726):**
- `.card, .project-card, .testimonial-card, .experience-item { padding: 18px; border-radius: 12px; }`
- `.project-body { padding: 16px; }`
- `.project-thumb { font-size: 2.2rem; aspect-ratio: 2/1; }`
- `.project-body h3 { font-size: 1.05rem; }`
- `.project-body p { font-size: 0.9rem; }`

### Structural Notes — Latest Writing

- **Grid**: `repeat(auto-fit, minmax(300px, 1fr))` — responsive grid, 1-up-to-4 cards on desktop, collapsing to fewer columns on mobile.
- **Semantic mismatch**: The "Writing / Build Log" section uses `.projects-grid` and `.project-card` classes to display blog posts. This reuses project styling for blog content, which is functionally fine but semantically confusing — the classes and styling are named/optimized for project case studies, not blog essays/notes.
- **backdrop-filter**: Like testimonials, `.project-card` uses `backdrop-filter: none`. Consistent with the rest of the card pattern.
- **border-radius**: `0` by default, switching to `12px` at max-width 480px (line 723). Same pattern as testimonials — mobile rule exists but defaults to square corners.
- **Inline style for section-eyebrow margin**: `<div class="section-eyebrow" style="margin-bottom:6px;">` — inline styles used instead of a CSS class, suggesting the 6px margin is a section-specific override not captured in the stylesheet.
- **Missing wrapping div**: The section uses the standard `<section class="section container fade-in">` pattern, but the inner content grid `.projects-grid` is a reuse of the projects layout rather than a dedicated `.writing-grid` or `.blog-grid`. This creates a maintenance burden if blog styles need to diverge from project styles.

---

## 3. Footer

### HTML Structure

The footer is **not present in index.html** directly. It is injected via JavaScript (`assets/js/script.js:51–62`):

```javascript
const footerHTML = `
  <footer id="site-footer">
    <div class="footer-inner">
      <p>...</p>
      <div class="footer-links">
        <a>...</a>
      </div>
    </div>
  </footer>`;
body.insertAdjacentHTML('beforeend', footerHTML + terminalHTML);
```

So the home page DOM does not contain footer markup until `script.js` runs and injects it.

### CSS Rules (style.css:372–377)

| Selector | Line | Property | Value |
|---|---|---|---|
| `#site-footer` | 372 | `border-top` | `1px solid var(--border)` |
| | | `background` | `var(--bg-card)` |
| | | `padding` | `48px 24px` |
| | | `margin-top` | `80px` |
| `.footer-inner` | 373 | `max-width` | `var(--max-width)` |
| | | `margin` | `0 auto` |
| | | `display` | `flex` |
| | | `justify-content` | `space-between` |
| | | `align-items` | `center` |
| | | `gap` | `24px` |
| | | `flex-wrap` | `wrap` |
| `.footer-inner p` | 374 | `font-size` | `0.9rem` |
| | | `color` | `var(--text-muted)` |
| | | `font-family` | `var(--font-mono)` |
| `.footer-links` | 375 | `display` | `flex` |
| | | `gap` | `24px` |
| | | `align-items` | `center` |
| `.footer-links a` | 376 | `font-size` | `0.88rem` |
| | | `color` | `var(--text-muted)` |
| | | `font-weight` | `500` |
| | | `transition` | `color var(--transition)` |
| `.footer-links a:hover` | 377 | `color` | `var(--accent)` |

**Responsive (max-width: 480px, style.css:490–491):**
- `.footer-inner { flex-direction: column; text-align: center; gap: 16px; }`
- `.footer-links { flex-wrap: wrap; justify-content: center; gap: 12px; }`

### Structural Notes — Footer

- **HTML absence**: The footer CSS is fully defined but the markup lives in an external JS file. This is a pattern used elsewhere in the portfolio (the author notes in `plan-bg.md:41`: "I wrote the site as pure static HTML with a JS-injected header/footer"). The upside is a single footer template for all pages; the downside is that the home page has no footer markup in the initial HTML.
- **Consistent spacing**: `margin-top: 80px` on the footer and `padding-bottom: 80px` on `main.page` (style.css:96) create a consistent bottom margin rhythm.
- **Flex layout**: `.footer-inner` uses `flex: justify-content: space-between` with `.footer-links` on one side and `<p>` on the other. At narrow widths, this stacks vertically.
- **Border**: `border-top: 1px solid var(--border)` where `--border: rgba(255, 255, 255, 0.08)` — a very subtle divider against the `var(--bg-card)` background (`rgba(255, 255, 255, 0.03)`).
- **No box-shadow or border-radius**: The footer has no box-shadow and no border-radius properties, matching the "no-rounded-corners" pattern of the rest of the site (all cards use `border-radius: 0`).

---

## 4. Summary of Design Patterns & Missing/Worth‑Noting Items

### Class Names & Grid Structures

| Component | Grid | `grid-template-columns` | `gap` |
|---|---|---|---|
| `.testimonials-grid` | mobile‑first auto-fit | `repeat(auto-fit, minmax(280px, 1fr))` | `20px` |
| `.projects-grid` (used for writing) | mobile‑first auto-fit | `repeat(auto-fit, minmax(300px, 1fr))` | `24px` |
| `.services-grid` | `repeat(auto-fit, minmax(280px, 1fr))` | `20px` |
| `.skills-grid` | `repeat(auto-fill, minmax(140px, 1fr))` | `12px` |
| `.process-grid` | `repeat(auto-fit, minmax(230px, 1fr))` | `20px` |
| `.bento-grid` (legacy) | `grid-template-columns: repeat(3, 1fr)` | `24px` |
| `.metrics-grid` | `grid-template-columns: repeat(4, 1fr)` | `20px` |

### Backdrop‑filter

- **Universal value**: `backdrop-filter: none` on all card types: `.card`, `.testimonial-card`, `.project-card`, `.service-card`, `.experience-item`, `.skills-grid .skill-item`, `.process-grid .process-step`, `.bento-card`, `.metrics-grid .metric-card`.
- **Rationale**: The dark solid background (`#0a0a0f`) makes the blur effect subtle to negligible. The designer may have disabled it to keep rendering lightweight, or it may have been an oversight from a earlier design iteration where blur was intended.

### rgba Backgrounds

- `--bg-card: rgba(255, 255, 255, 0.03)` — nearly transparent white, used as card background overlay.
- Borders: `rgba(255, 255, 255, 0.08)` (`--border`) and `rgba(255, 255, 255, 0.15)` (`--border-strong`).
- Hover states: `rgba(255, 255, 255, 0.05)` on card hover.
- All rgba values are very low-opacity, preserving the dark theme while adding slight depth.

### box-shadow

- Global shadow vars: `--shadow-sm`, `--shadow`, `--shadow-lg` defined in `:root` but **never used** on any component in the home page.
- All card hover states explicitly set `box-shadow: none`.
- Only the `.terminal-hero` (line 983) and a few other components use box-shadow via the var system.
- Conclusion: The home page intentionally avoids drop shadows, relying on `transform: translateY(-2px)` or `translateY(-4px)` for subtle lift on hover.

### border-radius

- Design tokens: `--radius: 10px`, `--radius-lg: 20px`, `--radius-xl: 20px`.
- **Actual usage on home page**: `border-radius: 0` on `.card`, `.testimonial-card`, `.project-card`, `.project-body`, `.experience-item`, `.skills-grid .skill-item`, `.process-grid .process-step`, `.metrics-grid .metric-card`.
- **Rounded only at mobile**: `border-radius: 12px` at max-width 480px (lines 723, 751) — applied to cards and testimonial quotes.
- **Rounded elsewhere**: `.theme-toggle` uses `--radius` (10px), `.shape` elements use `50%`, `.floating-badge` uses `999px`, `.status-badge` uses `999px`.
- **Pattern**: Square corners by default, rounded only on small screens. This is unconventional but creates a very crisp, geometric aesthetic consistent across the site.

### Missing Wrapping Divs / Structural Issues

1. **Footer HTML injected via JS** (index.html has no `<footer>` markup; it's added by `script.js`). This means search engines or scrapers reading raw HTML won't see footer links/credit unless JS executes.

2. **"Latest Writing" reuses `.projects-grid` + `.project-card`** — the blog/post section uses project-styling classes. If blog content needs different styling (e.g., different card padding, typography, or hover effects), changes risk affecting both projects and writing sections. A dedicated `.writing-grid` or `.blog-card` class would be cleaner.

3. **Inline style for `.section-eyebrow margin`** in the writing section: `<div class="section-eyebrow" style="margin-bottom:6px;">` — the 6px margin is not defined in CSS, suggesting it's a ad-hoc override. Either add a `.writing-eyebrow` rule or move the margin to the base `.section-eyebrow`.

4. **`backdrop-filter: none` on every card** — while intentional for this dark theme, it means there's no visual layering effect even on sections where a subtle blur could improve depth (e.g., separating testimonials from the hero background).

5. **No `border-radius` on mobile-default cards** — `border-radius: 0` is the global default, and the only rounded corners appear at `<480px`. This creates a jarring transition from square-to-rounded as the viewport shrinks, rather than a consistent-radius system.

6. **The `#site-footer` CSS exists but has no HTML in index.html** — the footer is JS-injected. If JS fails or is blocked, the home page ends abruptly after the CTA section with no site footer credit/navigation.
