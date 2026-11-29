# Agene Sunday Okoh — Portfolio | AI-Native Full Stack Developer

[Live Demo](https://agene-okoh.vercel.app) · [GitHub](https://github.com/asobuilds) · [Contact](agensunday143@gmail.com)

---

## Architecture Overview

This is a **static portfolio website** built with HTML, CSS, and Vanilla JavaScript. There is **no framework** and **no build step** for the site itself — it is fast by default, cheap to host, and easy to read.

A **Node.js build step** processes blog posts using `gray-matter` (markdown frontmatter parsing) and `marked` (markdown-to-HTML rendering). The build command is `npm run build` (or `node scripts/build-blog.js`), which generates:

- `blog/index.html` — post index + newsletter
- `blog/search-index.json` — Fuse.js index for client-side search
- `feed.xml` — RSS 2.0 feed
- `sitemap.xml` — 20+ URLs

**Key design decisions:**

- **Deliberately no framework** — vanilla JS, semantic HTML5, single stylesheet
- **Static-site approach** with Node.js build step for blog content only
- **Client-side technologies:** Fuse.js for search, Giscus for comments, Formspree for forms, Buttondown for newsletter
- **SEO infrastructure:** sitemap.xml, robots.txt, OpenGraph tags, Google Search Console verified
- **Analytics:** Vercel Analytics (privacy-respecting)
- **Dark mode** — persists across pages via localStorage
- **Terminal overlay** — `Ctrl + \`` with 10+ commands
- **Reading experience** — estimated reading time, progress bar, sticky table of contents
- **Health check** — `.\\health-check.ps1` before every deploy; ✅ ALL CLEAR means safe to deploy

---

## Live Demo

- **https://agene-okoh.vercel.app**

---

## Key Features

- **Interactive Playground** — algorithm visualizer/physics sandbox (`playground.html`)
- **Filterable projects grid** — 6 project case studies
- **Dynamic hero section** — on `index.html` with proof strip, animation delays, responsive grids
- **Working contact funnel** — Formspree form + direct links (email, WhatsApp, LinkedIn, GitHub, X)
- **Client-side search** — Fuse.js, indexes both posts and projects
- **Reading experience** — estimated reading time, progress bar, sticky table of contents
- **Comments** — Giscus (GitHub Discussions) on every post; hidden gracefully when `GISCUS_REPO_ID`/`GISCUS_CATEGORY_ID` env vars are not set
- **Newsletter signup** — Buttondown
- **RSS feed** — `feed.xml` at repo root
- **Dark / Light mode toggle** — sun/moon button in navbar, persists via `localStorage` under key `theme`
- **Terminal overlay** — `Ctrl + \``, 10+ commands
- **SEO** — sitemap, robots, OpenGraph tags, Google Search Console verified
- **Analytics** — Vercel Insights (`/_vercel/insights/script.js`) on every page
- **Auto-rebuild on publish** — Vercel Deploy Hook (`VERCEL_DEPLOY_HOOK_URL`) triggers instant build after GitHub commit
- **Admin dashboard** — `/admin` with password-protected publish/delete/list of blog posts
- **Health check** — `.\\health-check.ps1` before every deploy; ✅ ALL CLEAR means safe

---

## Local Development

```bash
npm install          # Install dependencies (gray-matter, marked)
python3 -m http.server 8000    # Start local server, visit http://localhost:8000
npm run build        # Generate blog index, search index, RSS, sitemap
# Alternatively: open index.html (macOS) or start index.html (Windows)
```

No framework required — vanilla JS, semantic HTML5, single stylesheet. Production paths match Vercel rewrites, trailing-slash-off.

---

## Deployment

```bash
vercel --prod
```

**Health check mandatory:** Run `.\\health-check.ps1` before every deploy.

✅ **ALL CLEAR** means safe to deploy, ship.

❌ **ISSUES FOUND** means do not deploy until fixed.

Vercel configuration in `vercel.json`:

- `buildCommand`: `npm run build`
- `outputDirectory`: `.`
- `cleanUrls`: true
- `trailingSlash`: false
- Headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` (geolocation=(), microphone=(), camera=())
- Cache rules: 60s for CSS/JS, 1 year immutable for images
- Redirects: old CommunityShield URLs 301-redirected to NativityGuard

---

## Architecture Overview (Updated)

This portfolio demonstrates **engineering efficiency** through:

- **Static-site approach** — no runtime dependencies, fast by default, cheap to host
- **AI-assisted development** — multi-agent workflow (OpenCode/Gemini) for rapid iteration across CSS restructuring, content synthesis, and documentation
- **Modern tooling** — `gray-matter` + `marked` for blog processing, Fuse.js for search, Giscus for comments
- **Vercel deployment** — Git Integration, auto-deploys, health checks, edge headers
- **Responsive design** — mobile-first, matches production paths, trailing-slash-off

---

## Project Structure

```
agene-okoh-portfolio/
├── index.html                      # Homepage (restructured hero + bento grids)
├── about.html                      # Bio + resume embed
├── experience.html                 # Timeline + skills
├── projects.html                   # Filterable project grid
├── services.html                   # Service offering
├── process.html                    # How I work
├── contact.html                    # Contact + Formspree
├── resume.html                     # Printable classic white-paper format
├── playground.html                 # Algorithm visualizer/physics sandbox
├── 404.html
│
├── blog/
│   ├── index.html                  # Post index + newsletter
│   ├── search.html                 # Client-side search
│   ├── search-index.json           # Fuse.js index
│   └── *.html                      # Individual posts
│
├── projects/
│   └── *.html                      # Per-project case studies (6 total)
│
├── assets/
│   ├── css/style.css               # Design system + all styles
│   ├── js/script.js                # All JS (terminal, particles, TOC, forms)
│   ├── images/                     # Profile, screenshots, mockups
│   └── documents/                  # Agene_Okoh_Resume.pdf
│
├── feed.xml                        # RSS 2.0
├── sitemap.xml                     # 20+ URLs
├── robots.txt
├── vercel.json                     # Vercel config (build, headers, redirects)
├── package.json                    # Dependencies: gray-matter, marked; script: build
├── README.md                       # Professional rewrite (this document)
└── AGENTS.md                       # Updated agent workflow instructions
```

---

## About Me

I'm Agene Sunday Okoh, AI-Native Full Stack Developer building web applications at the intersection of AI and civil tech. With 3 years of experience delivering production-grade apps using Python, Go, and React, I specialize in AI-integrated systems, distributed architectures, and data-driven process optimization. I'm open to full-time roles, freelance projects, and collaborations on civic tech and AI-for-good work.

📧 agenesunday143@gmail.com · WhatsApp · LinkedIn · GitHub · X

---

## License

MIT — feel free to learn from the structure and code. Please don't copy the content (bio, project descriptions, essays) verbatim.