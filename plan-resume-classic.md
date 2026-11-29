# Plan: Classic "White Paper" Resume Design

## 1. Layout — Single Column, A4 Document Style
- **Body background:** `#ffffff` (pure white)
- **Text color:** `#000000` (pure black)
- **Container:** `max-width: 800px; margin: 0 auto; padding: 40px;`
- **Purpose:** Standard A4 document format that centers on any screen
- **No grid, no flexbox** for page structure — just block-level flow
- **Print:** `@media print` keeps same layout, removes site chrome (navbar/footer)

## 2. Typography — Clean Resume Fonts
- **Primary font:** `Times New Roman, serif` (traditional resume font) 
- **Fallback:** `Georgia, serif` 
- **Alternative:** `Arial, Helvetica, sans-serif` if sans-serif preferred
- **Name:** `font-size: 2rem; font-weight: 700; color: #000000; margin-bottom: 8px; line-height: 1.2;`
- **Section headers:** `text-transform: uppercase; font-size: 1.25rem; font-weight: 700; color: #000000; margin-top: 32px; margin-bottom: 16px; border-bottom: 1px solid #000000; padding-bottom: 8px;`
- **Body text:** `font-size: 1rem; line-height: 1.5; color: #000000;`
- **Contact info:** `font-size: 0.9rem; color: #333333; margin-bottom: 24px; display: block;`
- **Print:** Ensure fonts render at correct sizes, no font substitution issues

## 3. Content — Synthesized Exactly as Specified

### Header Block
```
Agene Sunday Okoh
AI-Native Full Stack Developer
agensunday143@gmail.com | +234 816 713 5998 | github.com/asobuilds | agene-okoh.vercel.app
```

### PROFESSIONAL SUMMARY
Full-stack developer with 3 years of experience building production web applications using Python, Go, and React. Specialized in AI-integrated systems, distributed architectures, and data-driven process optimization (NumPy, pandas, PostgreSQL). Shipped 5 live products, including an AI job-matching engine and a civic-tech safety platform. Comfortable owning the entire stack: database design, API architecture, frontend, deployment, and post-launch support.

### TECHNICAL SKILLS
Languages: Python, Go, JavaScript (ES2023), SQL, HTML/CSS, Bash
Frontend: React 19, Vite, Tailwind, CSS Grid, PWA
Backend: FastAPI, Gin, Node.js, REST, GraphQL, WebSockets, JWT
Databases: PostgreSQL (PostGIS), Redis, SQLite
AI/Data: scikit-learn, PyTorch, NumPy, pandas, RAG, OpenRouter
DevOps: Docker, Vercel, Render, GitHub Actions
Methodologies: Agile / Scrum, Test-Driven Development

### EXPERIENCE

**Freelance Full Stack Developer** | 2023 – Present
- Designed and shipped **NativityGuard.com** (Go, React 19, PostgreSQL) — a civic-tech platform bridging rural communities and security units with full case lifecycle, GIS crime-index map, and audit trails.
- Built **DevCraft Career** (React, Python, Vercel) — a CV builder + AI job matcher that scans private, government, and freelance listings.
- Delivered **LeadClear Journal** (client landing page) — integrated Selar payments and lead funnels.
- Developing **Plant Assistant** (Python, scikit-learn, PWA) — offline-first plant identification with geolocation-based seasonal advisory.

**Learn2Earn Nigeria** | 2022
Software Development Program
- Built interactive React components for undergraduate labs.
- Refactored C++ modules for financial analytics tools.
- Conducted exploratory data analysis in Python (pandas/NumPy) to deliver insights for research projects.
- Designed and delivered hands-on workshops for 30+ junior developers (95% satisfaction).

### EDUCATION
B.A. Philosophy — Federal University Lafia (2018–2024)
Learn@Earn Nigeria — Software Development Program (2022)
AI Fundamentals Certification — In Progress

## 4. Print Styling — `@media print`
- **Preserve layout:** Same `max-width: 800px; margin: 0 auto; padding: 40px;` — no shrinking
- **Page breaks:** Prevent awkward breaks within sections (`page-break-inside: avoid;`)
- **No site chrome:** Ensure navbar and footer from the main site do not appear
- **Force colors:** `body { background: #fff; color: #000 !important; }` all elements
- **Remove:** `box-shadow`, `border-radius`, `background gradients` for print
- **Keep:** `max-width`, `margin`, `padding`, `page-break` controls
- **Print link:** Ensure "View Full Resume" button/link works when printed

## 5. Implementation Steps
1. **Completely rewrite `resume.html`:** Single-column flow, header block, PROFESSIONAL SUMMARY, TECHNICAL SKILLS ( formatted as listed), EXPERIENCE with freelance and Learn2Earn sections, EDUCATION — exact text blocks as specified
2. **Completely rewrite `assets/css/resume.css`:** 
   - `body { background: #fff; color: #000; font-family: Times New Roman, serif; max-width: 800px; margin: 0 auto; padding: 40px; }`
   - No grid/flex for page structure
   - Standard heading styles (h1-like for name, h2-like for PROFESSIONAL SUMMARY/TECHNICAL SKILLS/EXPERIENCE/EDUCATION)
   - `@media print` that preserves the A4-center layout and removes any web chrome
3. **Update `about.html`:** Ensure "View Full Resume" button points to `resume.html` with `target="_blank"`
4. **Run `npm run build`** to verify