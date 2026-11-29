# Plan: Fix Resume Link and Preview on About Page

## 1. Update HTML Link in `about.html`
- **Change:** The "Download Resume (PDF)" button
- **Current:** `<a href="resume.html" download="Agene_Okoh_Resume.pdf" class="btn btn-primary" style="width:100%; justify-content:center;" target="_blank">⬇ Download Resume (PDF)</a>`
- **New:** `<a href="resume.html" class="btn btn-primary" style="width:100%; justify-content:center;" target="_blank">View Full Resume ↗</a>`
- **Rationale:** 
  - Text now accurately reflects that clicking opens an HTML page, not a PDF download
  - Removed `download` attribute since we're navigating to HTML, not forcing a download
  - Keeps `target="_blank"` so it opens in a new tab
  - Maintains full-width styling with `width:100%`

## 2. Update Preview Iframe in `about.html`
- **Change:** The `<iframe>` that shows the "Resume Preview"
- **Current:** `<iframe src="assets/Agene_Okoh_Resume.pdf" width="100%" height="420" title="Agene S. Okoh — Resume"><p>Your browser does not support PDFs. <a href="assets/Agene_Okoh_Resume.pdf" download>Download the PDF</a>.</p></iframe>`
- **New:** `<iframe src="resume.html" width="100%" height="420" title="Agene S. Okoh — Resume"><p>Your browser does not support HTML pages. <a href="resume.html" target="_blank">View Full Resume ↗</a>.</p></iframe>`
- **Rationale:**
  - Iframe now loads `resume.html` instead of the old/corrupted PDF
  - Shows the new HTML resume with NativityGuard.com and all synthesized skills
  - Fallback text updated to link to `resume.html` with `target="_blank"`
  - Same dimensions (100% width, 420px height) maintain layout

## 3. Ensure `resume.html` Contains Correct Data
- **Must include:**
  - Name: "Agene Sunday Okoh" or "Agene S. Okoh"
  - Role: "AI-Native Full Stack Developer"
  - Contact: agenesunday143@gmail.com · +234 816 713 5998 · github.com/asobuilds
  - Summary: "Full-stack developer with 3 years of experience building production web applications using Python, Go, and React. Specialized in AI-integrated systems, distributed architectures, and data-driven process optimization (NumPy, pandas, PostgreSQL). Shipped 5 live products, including an AI job-matching engine and a civic-tech safety platform. Comfortable owning the entire stack: database design, API architecture, frontend, deployment, and post-launch support."
  - **NativityGuard.com** mention (Go, React 19, PostgreSQL) — civic-tech platform
  - All skills from latest text file:
    - Languages: Python, Go, JavaScript (ES2023), SQL, HTML/CSS, Bash
    - Frontend: React 19, Vite, Tailwind, CSS Grid, PWA
    - Backend: FastAPI, Gin, Node.js, REST, GraphQL, WebSockets, JWT
    - Databases: PostgreSQL (PostGIS), Redis, SQLite
    - AI/Data: scikit-learn, PyTorch, NumPy, pandas, RAG, OpenRouter
    - DevOps: Docker, Vercel, Render, GitHub Actions
    - Methodologies: Agile / Scrum
  - Experience sections (Freelance 2023–Present, Learn2Earn Nigeria 2022)
  - Education: B.A. Philosophy — Federal University Lafia (2018–2024), Learn@Earn Nigeria — Software Development Program (2022), AI Fundamentals Certification (In Progress)

## 4. Create/Update `assets/css/resume.css`
- **Must include:**
  - Professional, pristine styling: white background, dark text (#2d3748), clean sans-serif font (Segoe UI, Tahoma, Arial)
  - A4 page size with 2cm margins for print
  - `@media print` rules to strip navbar/footer and print perfectly
  - `print-color-adjust: exact` for accurate rendering
  - Section headers with clear hierarchy
  - Skill grid layout (3 columns desktop, 2 columns mobile)
  - Print optimizations: `.no-print { display: none !important; }`, body * visibility toggling
  - Responsive grid that stacks on mobile

## 5. Run `npm run build`
- Verify all changes are reflected in generated files
- Confirm `about.html` has updated link and preview
- Confirm `resume.html` renders correctly with all synthesized data
- Confirm `assets/css/resume.css` prints cleanly