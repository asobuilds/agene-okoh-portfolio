# Plan: Complete Rewrite of README.md and AGENTS.md

## 1. README.md — Professional Rewrite

### Project Title & Tagline
**Agene Sunday Okoh — Portfolio | AI-Native Full Stack Developer**

### Live Demo
- **Live Demo:** https://agene-okoh-portfolio.vercel.app
- **Vercel Deployment:** Deployed via Vercel Git Integration with `vercel --prod` for production releases

### Architecture Overview
- **Static-site approach** with Node.js build step
- **No framework, no build step for the site itself** — pure HTML, CSS, Vanilla JS
- **Blog processing:** `gray-matter` for markdown frontmatter parsing + `marked` for markdown-to-HTML rendering
- **Build command:** `npm run build` (or `node scripts/build-blog.js`)
- **Generated outputs:** `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.json`
- **Legacy HTML posts** in `blog/` read for metadata only; never overwritten by build
- **Client-side technologies:** Fuse.js for search, Giscus for comments, Formspree for forms, Buttondown for newsletter
- **SEO infrastructure:** sitemap.xml, robots.txt, OpenGraph tags, Google Search Console verified
- **Analytics:** Vercel Analytics (privacy-respecting)
- **Dark mode:** persists across pages via localStorage
- **Terminal overlay:** `Ctrl + \`` with 10+ commands
- **Reading experience:** estimated reading time, progress bar, sticky table of contents

### Key Features
- **Interactive Playground** — algorithm visualizer/physics sandbox (playground.html)
- **Filterable projects grid** — 6 project case studies (DevCraft Career, NativityGuard, Plant Assistant, LeadClear Journal, My Creative Partner, Portfolio Ecosystem)
- **Dynamic hero section** — on index.html with proof strip, animation delays, responsive grids
- **Working contact funnel** — Formspree form + direct links (email, WhatsApp, LinkedIn, GitHub, X)
- **Client-side search** — Fuse.js, indexes both posts and projects
- **Reading experience** — estimated reading time, progress bar, sticky table of contents
- **Comments** — Giscus (GitHub Discussions) on every post
- **Newsletter signup** — Buttondown
- **RSS feed** — feed.xml at repo root
- **Dark mode** — persists across pages
- **Terminal overlay** — `Ctrl + \``, 10+ commands
- **SEO** — sitemap, robots, OpenGraph tags, Google Search Console verified
- **Analytics** — Vercel Analytics (privacy-respecting)
- **Health check** — `.\\health-check.ps1` before every deploy; ✅ ALL CLEAR means safe

### Local Development
- **Exact commands:**
  ```bash
  npm install        # Install dependencies (gray-matter, marked)
  python3 -m http.server 8000    # Start local server, visit http://localhost:8000
  npm run build      # Generate blog index, search index, RSS, sitemap
  # Alternatively: open index.html (macOS) or start index.html (Windows)
  ```
- **No framework required** — vanilla JS, semantic HTML5, single stylesheet
- **Production paths match** Vercel rewrites, trailing-slash-off

### Deployment
- **Deployed to Vercel** — every git push to main can be wired to auto-deploy via Vercel Git Integration, or manually via CLI:
  ```bash
  vercel --prod
  ```
- **Health check mandatory:** Run `.\\health-check.ps1` before every deploy
- **✅ ALL CLEAR** means safe to deploy, ship
- **❌ ISSUES FOUND** means do not deploy until fixed
- **Vercel configuration** in `vercel.json`: buildCommand, outputDirectory, cleanUrls, trailingSlash, headers (security), redirects (URL redirects from old CommunityShield rebrand)

### Agentic Development
- **This project was built using a multi-agent workflow** (OpenCode/Gemini) to showcase modern AI-assisted development efficiency
- **Workflow:** Recon → Plan → Execute across 3 agents per feature area
- **Demonstrates:** How AI agents can collaboratively restructure CSS grids, synthesize resume content, update documentation, and maintain a static portfolio site
- **Efficiency gain:** Rapid iteration across CSS restructuring, content synthesis, and documentation without manual handoffs

### Project Structure (Updated)
```
agene-okoh-portfolio/
├── index.html          # Homepage (restructured hero + bento grids)
├── about.html          # Bio + resume embed
├── experience.html     # Timeline + skills
├── projects.html       # Filterable project grid
├── services.html       # Service offering
├── process.html        # How I work
├── contact.html        # Contact + Formspree
├── resume.html         # Printable classic white-paper format
├── playground.html     # Algorithm visualizer/physics sandbox
├── 404.html
│
├── blog/
│   ├── index.html      # Post index + newsletter
│   ├── search.html     # Client-side search
│   ├── search-index.json # Fuse.js index
│   └── *.html          # Individual posts
│
├── projects/
│   └── *.html          # Per-project case studies (6 total)
│
├── assets/
│   ├── css/style.css   # Design system + all styles (recently restructured grids)
│   ├── js/script.js    # All JS (terminal, particles, TOC, forms)
│   ├── images/         # Profile, screenshots, mockups
│   └── documents/      # Agene_Okoh_Resume.pdf
│
├── feed.xml            # RSS 2.0
├── sitemap.xml         # 20+ URLs
├── robots.txt
├── vercel.json         # Vercel config (build, headers, redirects)
├── package.json        # Dependencies: gray-matter, marked; script: build
├── README.md           # Professional rewrite (this document)
└── AGENTS.md           # Updated agent workflow instructions
```

### About Me (Updated)
I'm Agene Sunday Okoh, AI-Native Full Stack Developer building web applications at the intersection of AI and civil tech. With 3 years of experience delivering production-grade apps using Python, Go, and React, I specialize in AI-integrated systems, distributed architectures, and data-driven process optimization. I'm open to full-time roles, freelance projects, and collaborations on civic tech and AI-for-good work.

📧 agenesunday143@gmail.com · WhatsApp · LinkedIn · GitHub · X

### License
MIT — feel free to learn from the structure and code. Please don't copy the content (bio, project descriptions, essays) verbatim.

---

## 2. AGENTS.md — Updated Agent Instructions

### Repo type
Static portfolio website (HTML/CSS/JS) with Node.js blog build step. Multi-agent workflow documented.

### Key directories
- `blog/` — generated blog index, posts, search index, RSS, sitemap
- `blog/posts/` — markdown source posts (built into HTML)
- `projects/` — static project case-study HTML files
- `assets/css/style.css` — site-wide styles (recently restructured grids)
- `assets/js/script.js` — site-wide behavior (terminal, particles, TOC, forms)
- `scripts/` — Node build tools
- `vercel.json` — Vercel deployment configuration
- `health-check.ps1` — PowerShell health check before deploy
- `README.md` — professional project documentation (rewritten)
- `AGENTS.md` — agent workflow instructions (updated)

### Build system
- **Command:** `npm run build` or `node scripts/build-blog.js`
- **What it does:** Reads `blog/posts/*.md`, generates per-post HTML, `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.json`
- **Legacy HTML posts** in `blog/` are read for metadata only; never overwritten by the build
- **Generated files:** `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.xml`
- **Dependencies:** `gray-matter`, `marked` — only these are installed
- **No test framework** — visual verification only

### Blog post workflow
- New markdown posts go in `blog/posts/` with frontmatter (`title`, `date`, `category`, `tags`, `heroImage`, `draft`)
- Drafts: set `draft: true` in frontmatter; excluded from published outputs but included in `markdownPostsAll`
- Legacy HTML files listed in `scripts/build-blog.js`'s `LEGACY_POST_FILES` are read for metadata only; HTML never regenerated
- **Synthesized resume content** now in `resume.html` with punchylegitimate metrics and • bullet points

### Local development
- **Exact commands:**
  ```bash
  npm install        # Install dependencies
  python3 -m http.server 8000    # Start server, visit http://localhost:8000
  npm run build      # Generate blog outputs
  # Alternatively: open index.html or start index.html
  ```
- **No build required** for the base site — just open files
- **Matches production paths** (Vercel rewrites, trailing-slash-off)

### Deployment
- `vercel --prod` deploys to Vercel
- **Health check:** run `.\\health-check.ps1` before deploying. ✅ ALL CLEAR means safe to deploy.
- **Vercel configuration** documented in `vercel.json` (buildCommand, headers, redirects)
- **URL redirects** from old CommunityShield rebrand documented

### Search index
- Regenerated by `npm run build` from published blog posts + projects
- `blog/search-index.json` uses Fuse.js for client-side search
- Do not manually edit; rebuild instead

### RSS & Sitemap
- Both regenerated by `npm run build` from published posts
- `feed.xml` at repo root; `sitemap.xml` at repo root
- URLs hardcoded to `https://agene-okoh-portfolio.vercel.app/...`

### Package dependencies
- `gray-matter` — markdown frontmatter parsing
- `marked` — markdown-to-HTML rendering
- Only these are installed; no other build dependencies

### No test framework
- No test scripts, no CI config, no unit tests detected
- Visual verification only: open built files in a browser

### Agentic Development
- **This project documentation was rewritten using a multi-agent workflow** (OpenCode/Gemini) to showcase modern AI-assisted development efficiency
- **Workflow pattern:** Recon → Plan → Execute across 3 agents per section
- **Documentation areas covered:** README.md comprehensive rewrite, AGENTS.md workflow update, resume.html content synthesis, CSS grid restructuring, date correction in resume
- **Efficiency goal:** Demonstrate how AI agents can collaboratively maintain a portfolio site without manual handoffs