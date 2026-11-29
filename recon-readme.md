# Recon: README.md & AGENTS.md Update Prep

## Repository Overview
- **Type:** Static portfolio website (HTML/CSS/JS) with Node.js blog build step
- **Root directory contains:** index.html, about.html, experience.html, projects.html, services.html, process.html, contact.html, resume.html, 404.html, playground.html, play.html, plus blog/, projects/, assets/, scripts/, admin/ directories
- **Key files mapped:**
  - `package.json` — project metadata, scripts (only `build`), dependencies (gray-matter, marked)
  - `README.md` — current documentation (needs comprehensive rewrite)
  - `AGENTS.md` — agent instructions (needs update to reflect current state)
  - `vercel.json` — Vercel deployment config (buildCommand, outputDirectory, headers, redirects)
  - `health-check.ps1` — PowerShell script validated before every Vercel deploy
  - `health-check.ps1` checks: index.html, about.html, projects.html, contact.html, style.css, script.js for existence, size, corruption
  - `scripts/build-blog.js` — Node script using gray-matter + marked to generate blog index, search index, RSS, sitemap from blog/posts/*.md
  - `resume.html` — printable resume (recently rewritten as classic white paper)
  - `index.html` — homepage (recently restructured with hero, bento grids, proof strip)

## Build System
- **Command:** `npm run build` or `node scripts/build-blog.js`
- **What it does:** Reads `blog/posts/*.md`, generates per-post HTML, `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.json`
- **Legacy HTML posts** in `blog/` are read for metadata only; never overwritten by build
- **Generated files:** `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.xml`
- **Dependencies:** `gray-matter` (markdown frontmatter parsing), `marked` (markdown-to-HTML rendering)
- **No other build dependencies installed**

## Package.json Scripts
- `"build": "node scripts/build-blog.js"` — only build script

## Key Directories
- `blog/` — generated blog index, posts, search index, RSS, sitemap
- `blog/posts/` — markdown source posts (built into HTML)
- `projects/` — static project case-study HTML files
- `assets/css/style.css` — site-wide styles and behavior
- `assets/js/script.js` — all JS (terminal, particles, reading time, TOC, form handling)
- `scripts/` — Node build tools
- `assets/images/` — profile, screenshots, mockups
- `assets/documents/` — résumé PDF (recently copied as Agene_Okoh_Resume.pdf)
- `vercel.json` — deployment config (buildCommand, redirects, headers, cleanUrls, trailingSlash)
- `README.md` — project documentation (needs complete rewrite)
- `AGENTS.md` — agent workflow instructions (needs update)

## Main Pages
- `index.html` — Homepage with hero section, proof strip, bento grids (restructured)
- `about.html` — Bio section with resume link and embedded PDF
- `experience.html` — Timeline + skills
- `projects.html` — Filterable project grid index
- `services.html` — Service offering
- `process.html` — How I work
- `contact.html` — Contact + Formspree form
- `resume.html` — Printable/resume page (recently classic white paper format)
- `playground.html` — Algorithm visualizer/physics sandbox interactive
- `index.html` — Alias/redirect for homepage
- `blog/index.html` — Blog post index + newsletter
- Individual blog posts under `blog/`

## Deployment Configuration (vercel.json)
- **buildCommand:** `npm run build`
- **outputDirectory:** `.` (root)
- **cleanUrls:** true
- **trailingSlash:** false
- **Headers:** X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Cache-Control for assets/images
- **Redirects:** 
  - `/resume` → `/assets/documents/resume.pdf` (temporary, non-permanent)
  - `/cv` → `/assets/documents/resume.pdf` (temporary, non-permanent)
  - `/projects/communityshield` → `/projects/nativityguard` (permanent 301)
  - `/blog/building-communityshield` → `/blog/building-nativityguard` (permanent 301)
- **Security headers:** X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy (geolocation=(), microphone=(), camera=())

## Local Development
- **No build required for the site** — just open `index.html` or run:
  ```bash
  python -m http.server 8000
  # then visit http://localhost:8000
  ```
- **Matches production paths** (Vercel rewrites, trailing-slash-off)
- **Alternative:** `open index.html` (macOS) or `start index.html` (Windows)

## Health Check
- **Before every deploy:** Run `.\\health-check.ps1`
- **✅ ALL CLEAR** means safe to deploy
- **Checks:** Critical files existence, size minimums, corruption marker (`C:\Users`), `<html>` tag presence
- **❌ ISSUES FOUND** means do not deploy

## Package Dependencies
- `gray-matter` — markdown frontmatter parsing
- `marked` — markdown-to-HTML rendering
- Only these are installed; no other build dependencies

## No Test Framework
- No test scripts, no CI config, no unit tests detected
- Visual verification only: open built files in a browser