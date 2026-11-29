# Plan: Redesign Resume with Modern 2-Column Grid

## 1. Layout — CSS Grid with 2 Columns
- **Container:** `display: grid; grid-template-columns: 30% 70%; gap: 0; height: 100vh;`
- **Left Column (30%):** Contact Info, Technical Skills, Education
  - Dark background: `#111111`
  - White text: `#ffffff`
  - Vertical alignment: `align-self: start` (or flex column)
  - Sticky header contact area
- **Right Column (70%):** Professional Summary, Experience, Selected Projects
  - White background: `#ffffff`
  - Dark text: `#111111` / `#2d3748`
  - Standard paragraph/section flow

## 2. Typography
- **Font family:** `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (modern sans-serif)
- **Name:** `font-size: 3rem; font-weight: 800; letter-spacing: -0.02em; color: #111111;` (huge and bold)
- **Section titles:** `text-transform: uppercase; letter-spacing: 0.15em; font-size: 1rem; font-weight: 700; color: #111111;` (uppercase letter-spaced)
- **Body text:** `font-size: 0.9rem; line-height: 1.6; color: #2d3748;`
- **Contact info:** `font-size: 0.85rem; color: #a0a0a0;`
- **Headers within sections:** `font-size: 1rem; font-weight: 600; color: #111111;`

## 3. Content — Exact Data
### Name: Agene Sunday Okoh
### Title: AI-Native Full Stack Developer
### Contact: agenesunday143@gmail.com | +234 816 713 5998 | github.com/asobuilds | agene-okoh.vercel.app

### Summary
Full-stack developer with 3 years of experience building production web applications using Python, Go, and React. Specialized in AI-integrated systems, distributed architectures, and data-driven process optimization. Shipped 5 live products, including an AI job-matching engine and a civic-tech safety platform.

### Skills (Technical Skills section, displayed in left column or as tagged tokens in right column)
Python, Go, JavaScript (ES2023), SQL, React 19, Vite, Tailwind, FastAPI, Gin, Node.js, PostgreSQL (PostGIS), Redis, Docker, Vercel, Git.

### Experience
**Freelance Full Stack Developer (2023–Present):**
- Designed and shipped **NativityGuard.com** (Go, React 19, PostgreSQL) — a civic-tech platform bridging rural communities and security units with full case lifecycle, GIS crime-index map, and audit trails.
- Built **DevCraft Career** (React, Python) — a CV builder + AI job matcher.
- Developing **Plant Assistant** (Python, scikit-learn) — offline-first plant identification and seasonal advisory.

**Learn2Earn Nigeria (2022):**
- Built interactive React components for undergraduate labs.
- Refactored C++ modules for financial analytics tools.
- Conducted data analysis in Python (pandas/NumPy) to deliver insights for research projects.

### Education
- **B.A. Philosophy** — Federal University Lafia (2018–2024)
- **Learn@Earn Nigeria** — Software Development Program (2022)

## 4. Print Styling — `@media print`
- **Page size:** A4, 2cm margins
- **Hide web elements:** navbar, footer chrome, any non-print tags
- **Print background:** white page, black text (no dark backgrounds when printing)
- **Single page:** ensure everything fits on one A4 page
- **No page numbering** on printed version (or subtle if needed)
- **Force fonts:** serif/sans-serif fallback for printers without Inter/system-ui
- **Key print rule:** `body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }` but backgrounds may need `background: white !important;` on body and `background: none !important;` on colored elements

## 5. Implementation Steps
1. **Rewrite `resume.html`:** 2-grid layout, left dark/right white, updated content
2. **Rewrite `assets/css/resume.css`:** modern typography, 2-column grid, print rules
3. **Update `about.html`** link if needed (already points to resume.html)
4. **Run `npm run build`** to verify