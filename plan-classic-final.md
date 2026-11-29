# Plan: Final Classic "White Paper" Resume

## 1. Layout — Pure Single-Column A4 Document
- **Body:** `background: #ffffff; color: #000000; font-family: Arial, Helvetica, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px;`
- **No grids, no flexbox, no sidebars, no dark backgrounds** — traditional "white paper" resume
- **Print `@media print`:** Same layout preserved, navbar hidden (the about.html page has no fixed navbar when viewing resume.html directly, but ensure no site chrome intrudes)
- **Page breaks:** `page-break-inside: avoid` on major sections

## 2. Content — EXACT Text from Text File
Replace entire `resume.html` body with this exact text, no invented metrics, no contradictions:

### Header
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

**Freelance Full Stack Developer** | 2024 – Present
- Designed and shipped **NativityGuard.com** (Go, React 19, PostgreSQL) — a civic-tech platform bridging rural communities and security units with full case lifecycle, GIS crime-index map, and audit trails.
- Built **DevCraft Career** (React, Python, Vercel) — a CV builder + AI job matcher that scans private, government, and freelance listings.
- Delivered **LeadClear Journal** (client landing page) — integrated Selar payments and lead funnels.
- Developing **Plant Assistant** (Python, scikit-learn, PWA) — offline-first plant identification with geolocation-based seasonal advisory.

**Learn2Earn Nigeria** | 2026
- Built interactive React components for undergraduate labs.
- Refactored C++ modules for financial analytics tools.
- Conducted exploratory data analysis in Python (pandas/NumPy) to deliver insights for research projects.
- Designed and delivered hands-on workshops for 30+ junior developers (95% satisfaction).

### EDUCATION
B.A. Philosophy — Federal University Lafia (2018–2024)
Learn@Earn Nigeria — Software Development Program (2022)
AI Fundamentals Certification — In Progress

## 3. Styling — Clean Sans-Serif Resume
- **Font family:** `Arial, Helvetica, sans-serif` (or `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`)
- **Header text:** `font-size: 2rem; font-weight: 700; color: #000000; margin-bottom: 8px; line-height: 1.2;`
- **Title:** `text-transform: uppercase; font-size: 1rem; font-weight: 700; color: #000000; margin-bottom: 24px;`
- **Section headers:** `text-transform: uppercase; font-size: 1.25rem; font-weight: 700; color: #000000; margin: 32px 0 16px 0; border-bottom: 1px solid #ccc; padding-bottom: 8px;`
- **Body text:** `font-size: 1rem; line-height: 1.5; color: #000000; margin: 0 0 16px 0;`
- **Bold labels:** `strong { color: #000000; }`
- **Links:** `a { color: #000000; text-decoration: underline; text-decoration-color: #ccc; }`
- **Lists:** `ul, li { font-size: 1rem; line-height: 1.5; color: #000000; margin: 0; padding-left: 20px; }`

## 4. Print Styling — `@media print`
- **Preserve layout:** `body { max-width: 800px; margin: 0 auto; padding: 40px; font-size: 1rem; }`
- **Force colors:** `body { background: #fff !important; color: #000 !important; }` all elements
- **Page breaks:** ` .page-break-inside { page-break-inside: avoid; }`
- **Hide site chrome:** Ensure no navbar/footer from about.html intrudes (resume.html stands alone)
- **Force black text:** `* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }`
- **Remove underlines on links** if they clutter the print version, or keep subtle underlines
- **Keep section borders:** `border-bottom: 1px solid #ccc` should remain visible in print

## 5. Execution Steps
1. **Completely overwrite `resume.html`:** New header block, PROFESSIONAL SUMMARY, TECHNICAL SKILLS (formatted as listed paragraphs), EXPERIENCE (Freelance 2024-Present + Learn2Earn 2026), EDUCATION (exact dates) — NO false metrics, NO contradictions
2. **Completely overwrite `assets/css/resume.css`:**
   - `body { background: #fff; color: #000; font-family: Arial, Helvetica, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px; }`
   - Section headers with uppercase, bold, border-bottom 1px solid #ccc
   - Body text 1rem, line-height 1.5, color #000
   - `@media print` preserving the A4 single-page layout
3. **Run `npm run build`** to verify