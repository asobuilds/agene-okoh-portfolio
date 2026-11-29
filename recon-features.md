# Portfolio Sections Below Hero — HTML Structure & CSS Style Guide

This document catalogs every section immediately following the hero in `/home/asobuild/agene-okoh-portfolio/index.html`, including their HTML structure, class/ID names, and exact CSS rules governing cards, glassmorphism, and spacing.

---

## 1. Bento Grid Section ("Ecosystem Overview")

**HTML location:** `index.html` lines 33–99

### HTML Structure
```html
<section class="section container fade-in">
  <div class="section-header" style="margin-bottom: 24px;">
    <div class="section-eyebrow">At a glance</div>
    <h2>Ecosystem Overview</h2>
    <p>Featured work, core tech stack, current availability, and latest writing.</p>
  </div>
  <div class="bento-grid">
    <!-- Box 1: Large featured project -->
    <a href="projects/devcraft-career.html" class="bento-card bento-large" style="padding: 0; overflow: hidden;">
      <div style="padding: 32px 32px 16px 32px;">
        <div class="section-eyebrow" style="margin-bottom: 8px;">Featured Project</div>
        <h3 style="font-size: 1.5rem; margin-bottom: 12px;">DevCraft Career</h3>
        <p>A professional CV builder that scans the internet for matching jobs and sends users the apply link. Deployed and in production use.</p>
        <div class="tags" style="margin-top: 16px;">
          <span class="tag">React</span>
          <span class="tag">Python</span>
          <span class="tag">Job APIs</span>
        </div>
      </div>
      <div style="width: 100%; height: 200px; margin-top: 16px; overflow: hidden;">
        <img src="assets/images/screenshots/devcraft.png" alt="DevCraft Career preview" style="width: 100%; height: 100%; object-fit: cover;" />
      </div>
    </a>

    <!-- Box 2: Tech Stack -->
    <div class="bento-card bento-small">
      <div>
        <div class="section-eyebrow" style="margin-bottom: 8px;">Tech Stack</div>
        <div style="font-size: clamp(1.5rem, 2.5vw, 2.25rem); font-weight: 800; font-family: var(--font-mono); line-height: 1.15; margin: 12px 0; color: var(--accent);">Python · Go · React · Vercel</div>
        <p style="font-size: 0.9rem;">Building high-performance systems and intelligent full-stack products.</p>
      </div>
      <div class="tags" style="margin-top: 16px;">
        <span class="tag">Python</span>
        <span class="tag">Go</span>
        <span class="tag">React</span>
        <span class="tag">Vercel</span>
      </div>
    </div>

    <!-- Box 3: Location & Status -->
    <div class="bento-card bento-small">
      <div>
        <div class="section-eyebrow" style="margin-bottom: 8px;">Location & Status</div>
        <h3 style="font-size: 1.25rem; margin-bottom: 8px;">Remote Worldwide</h3>
        <p style="font-size: 0.9rem;">Available for Q1/Q2 Projects.</p>
      </div>
      <div style="margin-top: 16px;">
        <span class="status-badge">Available for hire</span>
      </div>
    </div>

    <!-- Box 4: Latest Writing -->
    <a href="blog/map-and-territory.html" class="bento-card bento-wide">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
        <div>
          <div class="section-eyebrow" style="margin-bottom: 6px;">Latest Writing · Essay</div>
          <h3 style="font-size: 1.25rem; margin-bottom: 6px;">The Map and the Territory — Two Kinds of Engineering Knowledge</h3>
          <p style="font-size: 0.9rem;">Software engineering vs infrastructure — a philosophical look at where value sits in the AI era.</p>
        </div>
        <span class="btn btn-secondary" style="white-space: nowrap; flex-shrink: 0;">Read essay →</span>
      </div>
    </a>
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**General page container:**
- `index.html:34` — `<section class="section container fade-in">`
- `.section` (style.css:98): `padding: clamp(64px, 8vw, 104px) 0; background: transparent;`
- `.container` (style.css:97): `max-width: var(--max-width); margin-left: auto; margin-right: auto; padding-left: clamp(20px, 4vw, 32px); padding-right: clamp(20px, 4vw, 32px); width: 100%;`
- `.section-header` (style.css:99): `margin-bottom: clamp(32px, 5vw, 48px);`
- `.section-eyebrow` (style.css:100): `font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 8px;`

**Bento grid layout:**
- `.bento-grid` (style.css:1067–1071):
  - `display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;`
  - At `max-width: 1024px` (style.css:1107–1110): `grid-template-columns: repeat(2, 1fr);`
  - At `max-width: 768px` (style.css:1121–1128): `grid-template-columns: 1fr;`

**Individual bento cards — default `.bento-card` (style.css:1072–1088):**
- `background: rgba(255, 255, 255, 0.03);`
- `backdrop-filter: blur(16px);`
- `-webkit-backdrop-filter: blur(16px);`
- `border: 1px solid rgba(255, 255, 255, 0.08);`
- `border-radius: 20px;`
- `padding: 32px;`
- `display: flex; flex-direction: column; justify-content: space-between;`
- `transition: all var(--transition);`
- `position: relative; overflow: hidden; text-decoration: none; color: var(--text); box-shadow: none;`

**Hover state for `.bento-card` (style.css:1089–1094):**
- `transform: translateY(-4px);`
- `border-color: rgba(255, 255, 255, 0.2);`
- `background: rgba(255, 255, 255, 0.05);`
- (color stays `var(--text)`)

**Size variants:**
- `.bento-large` (style.css:1095–1098): `grid-column: span 2; background: rgba(255, 255, 255, 0.03);` (no extra glassmorphism rules — inherits `.bento-card`)
- `.bento-small` (style.css:1099–1102): `grid-column: span 1; background: rgba(255, 255, 255, 0.03);` (inherits `.bento-card`)
- `.bento-wide` (style.css:1103–1106): `grid-column: 1 / -1; background: rgba(255, 255, 255, 0.03);` (inherits `.bento-card`)

**Responsive behavior (style.css:1121–1128):**
- At `max-width: 768px`: all cards span 1 column (`grid-column: span 1`)

---

## 2. Metrics Section

**HTML location:** `index.html` lines 101–121

### HTML Structure
```html
<section class="section container fade-in metrics-section">
  <div class="metrics-grid">
    <div class="metric-card">
      <div class="metric-value" data-target="5" data-suffix="+">0+</div>
      <div class="metric-label">Apps Built & Shipped</div>
    </div>
    <div class="metric-card">
      <div class="metric-value" data-target="100" data-suffix="%">0%</div>
      <div class="metric-label">Uptime & Reliability</div>
    </div>
    <div class="metric-card">
      <div class="metric-value" data-target="3" data-suffix="+">0+</div>
      <div class="metric-label">Years Experience</div>
    </div>
    <div class="metric-card">
      <div class="metric-value" data-target="24" data-suffix="h">0h</div>
      <div class="metric-label">Response Guarantee</div>
    </div>
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**Section container:**
- `.metrics-section` (style.css:1133–1135): `padding: 40px 0 20px;`

**Metrics grid:**
- `.metrics-grid` (style.css:1136–1140):
  - `display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;`
  - At `max-width: 900px` (style.css:1172–1176): `grid-template-columns: repeat(2, 1fr);`
  - At `max-width: 480px` (style.css:1177–1181): `grid-template-columns: 1fr;`

**Individual metric cards (style.css:1141–1151):**
- `background: rgba(255, 255, 255, 0.03);`
- `backdrop-filter: blur(16px);`
- `-webkit-backdrop-filter: blur(16px);`
- `border: 1px solid rgba(255, 255, 255, 0.08);`
- `border-radius: 20px;`
- `padding: 28px 24px;`
- `text-align: center;`
- `box-shadow: var(--shadow-sm);` (0 1px 2px rgba(0,0,0,0.3))
- `transition: all var(--transition);`

**Hover state (style.css:1152–1157):**
- `border-color: var(--accent);` (#3b82f6)
- `background: rgba(255, 255, 255, 0.05);`
- `transform: translateY(-2px);`
- `box-shadow: var(--shadow);` (0 4px 12px rgba(0,0,0,0.4))

**Metric value styling (style.css:1158–1166):**
- `.metric-value`:
  - `font-family: var(--font-mono);`
  - `font-size: clamp(2rem, 3.5vw, 2.75rem);`
  - `font-weight: 700;`
  - `color: var(--accent);` (#3b82f6)
  - `line-height: 1.1;`
  - `margin-bottom: 8px;`
  - `letter-spacing: -0.03em`

**Metric label styling (style.css:1167–1171):**
- `.metric-label`:
  - `font-size: 0.9rem;`
  - `color: var(--text-muted);` (#a1a1aa)
  - `font-weight: 500`

---

## 3. Marquee Section (Infinite Scrolling)

**HTML location:** `index.html` lines 123–159

### HTML Structure
```html
<section class="marquee-section">
  <div class="marquee-track">
    <div class="marquee-content">
      <span class="marquee-item">AI-Native</span>
      <span class="marquee-separator">✦</span>
      <span class="marquee-item">60fps UX</span>
      ... (repeated items for Python, Go, React, Full-Stack, Cloud Architecture)
      <span class="marquee-separator">✦</span>
    </div>
    <div class="marquee-content" aria-hidden="true">
      ... (same content, hidden from screen readers)
    </div>
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**Marquee section (style.css:1186–1195):**
- `position: relative; width: 100%; overflow: hidden;`
- `background: var(--bg-alt);` (rgba(255, 255, 255, 0.02))
- `border-top: 1px solid var(--border);` (rgba(255, 255, 255, 0.08))
- `border-bottom: 1px solid var(--border);` (rgba(255, 255, 255, 0.08))
- `padding: 20px 0;`
- `margin: 40px 0;`

**Marquee track (style.css:1196–1203):**
- `display: flex; width: max-content;`
- `animation: scrollMarquee 25s linear infinite;`
- Hover pause (style.css:1201–1203): `.marquee-track:hover { animation-play-state: paused; }`

**Marquee content (style.css:1204–1210):**
- `display: flex; align-items: center; gap: 24px; padding-right: 24px; flex-shrink: 0;`

**Marquee items (style.css:1211–1219):**
- `font-family: var(--font-mono);`
- `font-size: 0.95rem;`
- `font-weight: 600;`
- `color: var(--text);` (#ffffff)
- `white-space: nowrap;`
- `letter-spacing: 0.04em;`
- `text-transform: uppercase;`

**Marquee separators (style.css:1220–1224):**
- `color: var(--accent);` (#3b82f6)
- `font-size: 0.8rem;`
- `opacity: 0.7;`

**Scroll animation (style.css:1225–1228):**
- `@keyframes scrollMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`
- Reduced motion fallback (style.css:1229–1234): `animation: none; overflow-x: auto;`

---

## 4. Services & Capabilities Section

**HTML location:** `index.html` lines 161–221

### HTML Structure
```html
<section class="section container fade-in">
  <div class="section-header">
    <div class="section-eyebrow">What I can build for you</div>
    <h2>Services & Capabilities</h2>
    <p>From zero to production — full-stack engineering with an AI-native edge.</p>
  </div>
  <div class="services-grid">
    <div class="card service-card">
      <div class="service-icon">
        <svg viewBox="0 0 24 24" ...>...</svg>
      </div>
      <h3>AI-Powered Web Apps</h3>
      <p>Intelligent applications leveraging machine learning models...</p>
      <ul class="deliverables">
        <li>Custom LLM & ML integration</li>
        <li>Real-time data processing</li>
        <li>Streamlit & Web UI frontends</li>
      </ul>
    </div>
    ... (3 more service cards)
  </div>
  <div style="text-align:center; margin-top: 36px;">
    <a href="services.html" class="btn btn-ghost">Explore all services →</a>
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**Services grid (style.css:235):**
- `.services-grid`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;`

**Service cards — the `.card` rules apply directly (style.css:124–132):**
Since `.service-card` has no overridden styles, the generic `.card` rule governs:

- `background: rgba(255, 255, 255, 0.03);`
- `backdrop-filter: blur(16px);`
- `-webkit-backdrop-filter: blur(16px);`
- `border: 1px solid rgba(255, 255, 255, 0.08);`
- `border-radius: 20px;`
- `padding: 28px;`
- `transition: all var(--transition);`

**Service card hover (style.css:133):**
- `.card:hover`: `border-color: rgba(255, 255, 255, 0.2); background: rgba(255, 255, 255, 0.05); transform: translateY(-2px); box-shadow: var(--shadow);`

**Service-specific layout (style.css:236–243):**
- `.services-grid` (line 235) + `.service-card` (line 236): `display: flex; flex-direction: column;`
- `.service-icon` (line 237): `width: 44px; height: 44px; border-radius: 12px; background: var(--accent-soft); color: var(--accent); display: grid; place-items: center; margin-bottom: 18px;`
- `.service-icon svg` (line 238): `width: 22px; height: 22px;`
- `.service-card h3` (line 239): `margin-bottom: 10px;`
- `.service-card p` (line 240): `font-size: 0.94rem;`
- `.service-card .deliverables` (line 241): `margin-top: 18px; padding-top: 18px; border-top: 1px dashed var(--border); font-size: 0.88rem;`
- `.service-card .deliverables li` (line 242): `padding-left: 20px; position: relative; color: var(--text-muted); margin-bottom: 6px;`
- `.service-card .deliverables li::before` (line 243): `content: "→"; position: absolute; left: 0; color: var(--accent);`

---

## 5. Projects (Filterable) Section

**HTML location:** `index.html` lines 223–303

### HTML Structure
```html
<section class="section container fade-in">
  <div class="section-header">
    <div class="section-eyebrow">Portfolio Showcase</div>
    <h2>Projects I've Shipped</h2>
    <p>Real products, real users, real problems solved. Filter by category below.</p>
  </div>

  <div class="project-filter-bar" role="tablist" aria-label="Project categories">
    <button class="filter-btn active" data-filter="all" role="tab" aria-selected="true">All Projects</button>
    <button class="filter-btn" data-filter="aiml" role="tab" aria-selected="false">AI & ML</button>
    <button class="filter-btn" data-filter="fullstack" role="tab" aria-selected="false">Full Stack</button>
    <button class="filter-btn" data-filter="3d" role="tab" aria-selected="false">3D & Voice</button>
    <button class="filter-btn" data-filter="landing" role="tab" aria-selected="false">Landing Pages</button>
  </div>

  <div class="projects-grid">
    <a href="projects/devcraft-career.html" class="project-card" data-category="fullstack ai">
      <div class="project-thumb">💼</div>
      <div class="project-body">
        <h3>DevCraft Career</h3>
        <p>Users build a professional CV in minutes...</p>
        <div class="tags"><span class="tag">React</span><span class="tag">Python</span><span class="tag">Job APIs</span></div>
        <span class="project-link">Read case study →</span>
      </div>
    </a>
    ... (5 more project cards)
  </div>

  <div style="text-align:center; margin-top: 36px;">
    <a href="projects.html" class="btn btn-ghost">View all projects & catalog →</a>
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**Project filter bar (style.css:941–969):**
- `.project-filter-bar` (line 941): `display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-bottom: 36px;`
- `.filter-btn` (line 948): `font-family: var(--font-mono); font-size: 0.82rem; font-weight: 500; padding: 8px 18px; border-radius: 999px; background: var(--bg-card); border: 1px solid var(--border); color: var(--text-muted); cursor: pointer; transition: all var(--transition);`
- `.filter-btn:hover` (line 960): `border-color: var(--accent); color: var(--accent);`
- `.filter-btn.active` (line 964): `background: var(--accent); color: #fff; border-color: var(--accent); box-shadow: var(--shadow);` (0 4px 12px rgba(0,0,0,0.4))

**Projects grid (style.css:245):**
- `.projects-grid`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;`

**Project cards (style.css:246–259):**
- `.project-card`:
  - `display: flex; flex-direction: column;`
  - `background: rgba(255, 255, 255, 0.03);`
  - `backdrop-filter: blur(16px);`
  - `-webkit-backdrop-filter: blur(16px);`
  - `border: 1px solid rgba(255, 255, 255, 0.08);`
  - `border-radius: 20px;`
  - `overflow: hidden;`
  - `transition: all var(--transition);`
  - `color: var(--text); box-shadow: var(--shadow-sm);` (0 1px 2px rgba(0,0,0,0.3))
- Hover (style.css:259): `transform: translateY(-4px); box-shadow: var(--shadow-lg);` (0 20px 40px -12px rgba(0,0,0,0.6)); `border-color: var(--accent); background: rgba(255, 255, 255, 0.05); color: var(--text);`

**Project thumbnail (style.css:260):**
- `.project-thumb`: `aspect-ratio: 16/9; background: linear-gradient(135deg, var(--accent-soft), var(--success-soft)); display: grid; place-items: center; color: var(--accent); font-size: 2.2rem; border-bottom: 1px solid var(--border);`

**Project body (style.css:261):**
- `.project-body`: `padding: 24px; flex: 1; display: flex; flex-direction: column;`
- `.project-body h3` (line 262): `margin-bottom: 8px; color: #ffffff;`
- `.project-body p` (line 263): `font-size: 0.92rem; flex: 1; color: #a1a1aa;`
- `.project-body .project-link` (line 264): `margin-top: 18px; font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 6px;`

---

## 6. Testimonials Section

**HTML location:** `index.html` lines 305–344

### HTML Structure
```html
<section class="section container fade-in">
  <div class="section-header">
    <div class="section-eyebrow">Social proof</div>
    <h2>What People Say</h2>
    <p>Feedback from clients and collaborators I've built with.</p>
  </div>
  <div class="testimonials-grid">
    <div class="testimonial-card">
      <p class="testimonial-quote">"This is really nice honestly..."</p>
      <div class="testimonial-attrib">
        <div class="testimonial-avatar">AA</div>
        <div>
          <div class="testimonial-name">Anne Abiodun</div>
          <div class="testimonial-role">Founder · LeadClear Journal</div>
        </div>
      </div>
    </div>
    ... (2 more testimonial cards)
  </div>
</section>
```

### CSS Rules (from `assets/css/style.css`)

**Testimonials grid (style.css:543–547):**
- `.testimonials-grid`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;`

**Testimonial cards (style.css:548–559):**
- `.testimonial-card`:
  - `background: rgba(255, 255, 255, 0.03);`
  - `backdrop-filter: blur(16px);`
  - `-webkit-backdrop-filter: blur(16px);`
  - `border: 1px solid rgba(255, 255, 255, 0.08);`
  - `border-radius: 20px;`
  - `padding: 28px;`
  - `position: relative; transition: all var(--transition);`

**Testimonial card hover (style.css:560–565):**
- `border-color: var(--accent);`
- `background: rgba(255, 255, 255, 0.05);`
- `box-shadow: var(--shadow);` (0 4px 12px rgba(0,0,0,0.4))
- `transform: translateY(-2px);`

**Quote markup (style.css:577–584):**
- `.testimonial-quote`: `font-size: 1rem; color: var(--text); line-height: 1.65; margin-bottom: 20px; flex: 1; font-style: italic;`

**Attribution (style.css:585–591):**
- `.testimonial-attrib`: `padding-top: 16px; border-top: 1px solid var(--border); display: flex; align-items: center; gap: 12px;`

**Avatar (style.css:592–604):**
- `.testimonial-avatar`: `width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--success)); color: #fff; display: grid; place-items: center; font-family: var(--font-mono); font-weight: 700; font-size: 0.85rem; flex-shrink: 0;`

**Name & role (style.css:605–616):**
- `.testimonial-name`: `font-weight: 600; font-size: 0.92rem; color: var(--text); line-height: 1.3;`
- `.testimonial-role`: `font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;`

---

## 7. Writing / Build Log Section

**HTML location:** `index.html` lines 346–394

Uses the same `.projects-grid` and `.project-card` classes as Section 5, rendering blog posts as project cards with essay/building themes.

---

## 8. CTA Section

**HTML location:** `index.html` lines 396–404

### HTML Structure
```html
<section class="section container fade-in">
  <div class="card cta-banner" style="text-align:center; padding: 56px 28px; background: linear-gradient(135deg, var(--accent-soft), var(--success-soft)); border: 1px solid var(--accent); position: relative; overflow: hidden;">
    <div class="section-eyebrow">Ready to build?</div>
    <h2 style="font-size: clamp(1.8rem, 4vw, 2.5rem);">Tell me about your project.</h2>
    <p style="max-width: 520px; margin: 0 auto 28px; font-size: 1.05rem;">Whether you need a full-stack app, an AI feature, or a landing page that converts — I'll reply within 24 hours.</p>
    <a href="contact.html" class="btn btn-primary" style="font-size: 1.05rem; padding: 16px 32px;">Start a Conversation →</a>
  </div>
</section>
```

### CSS Rules

**The `.card cta-banner` inline styles override the generic `.card` rule for this specific instance:**
- `text-align: center;`
- `padding: 56px 28px;`
- `background: linear-gradient(135deg, var(--accent-soft), var(--success-soft));` — `var(--accent-soft)` = rgba(59, 130, 246, 0.1), `var(--success-soft)` = rgba(34, 197, 94, 0.12)
- `border: 1px solid var(--accent);` — #3b82f6
- `position: relative; overflow: hidden;`

**The generic `.Card` rules still apply as fallback but are largely overridden by inline styles.**

---

## Summary of Glassmorphism & Card Styling Patterns

| CSS Property | Value | Sections Using It |
|---|---|---|
| `background` | `rgba(255, 255, 255, 0.03)` | Bento cards, metric cards, service cards, project cards, testimonial cards |
| `backdrop-filter` | `blur(16px)` | Bento cards, metric cards, service cards, project cards, testimonial cards, now-section |
| `-webkit-backdrop-filter` | `blur(16px)` | Safari fallback — same sections as above |
| `border` | `1px solid rgba(255, 255, 255, 0.08)` | All card-type elements above |
| `border-radius` | `20px` (var(--radius-lg)) | All card-type elements above (12px in phone resp.) |
| `box-shadow` | `var(--shadow-sm)` = 0 1px 2px rgba(0,0,0,0.3) | Metric cards, project cards |
| | `var(--shadow)` = 0 4px 12px rgba(0,0,0,0.4) | Hover states on metric, testimonial, service cards |
| | `var(--shadow-lg)` = 0 20px 40px -12px rgba(0,0,0,0.6) | Hover states on project cards |
| `padding` | 28px (default) / 24px (small) / 32px (bento large) | Varies by component |
| `transition` | `var(--transition)` = 200ms cubic-bezier(0.4, 0, 0.2, 1) | All interactive elements |

**Glassmorphism effect:** The combination of `rgba` backgrounds (3% opacity) + `backdrop-filter: blur(16px)` creates the frosted-glass effect throughout the portfolio. Borders at 8% white opacity further soften the effect while maintaining readability against the dark background (`#0a0a0f`).
