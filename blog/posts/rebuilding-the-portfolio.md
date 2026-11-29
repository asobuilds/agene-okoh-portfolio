---
title: "The Multi-Agentic Rebuild: How I Rebuilt My Portfolio in One Day"
tags: [AI, OpenCode, Engineering, Workflow]
date: 2026-01-29
category: Engineering
heroImage: "/images/hero-wide.jpg"
---

# The Multi-Agentic Rebuild: How I Rebuilt My Portfolio in One Day

## Building with AI Agents

They say you can't make an omelet without breaking eggs. But rebuilding your entire portfolio website in a single day using only AI agents? That requires something closer to a miracle—or at least, a very strict workflow.

## The Setup: OpenCode + Gemini

It started with a simple goal: update the portfolio's CSS grids, fix the About page spacing, and create a proper resume system. What followed was a journey through CSS specificity wars, broken layouts, favicon 404s, and the very real struggle of getting AI to execute pixel-perfect changes without hallucinating.

## The Workflow: Recon → Plan → Execute

The key to pulling this off was the **Recon → Plan → Execute** pattern across three agents per section. Rather than having one agent try to do everything (which leads to context overflow and contradictory changes), we split the work:

- **Agent 1 (Recon):** Inspect the codebase, document current states, identify pain points
- **Agent 2 (Plan):** Create detailed implementation plans based on the reconnaissance
- **Agent 3 (Execute):** Actually make the changes

This division of labor meant that no single agent needed to hold the entire system in context at once. Each agent could focus on their specific domain while maintaining awareness of the bigger picture through the shared documentation (`recon-*.md`, `plan-*.md`).

## What Broke (And How We Fixed It)

### The About Page Spacing

The About page had too much empty space at the top and bottom. The root cause was `section` padding set to `clamp(64px, 8vw, 104px)`—far too generous for a portfolio that already has a dark navigation bar. We reduced it to `clamp(40px, 6vw, 80px)`, which instantly brought the "About Me" title closer to the navbar and eliminated the awkward bottom void.

We also changed `.about-grid` from `align-items: center` (which was vertically centering the text and image, making the text look "pushed down") to `align-items: start`, which aligned everything to the top of the grid while keeping text and image side-by-side on desktop.

### The Testimonial & Writing Grids

The "What People Say" and "Latest Writing" sections were using 3-card columns with `backdrop-filter: blur(16px)`, `border-radius: 0`, and `box-shadow: none`. We removed the remaining visual noise and created clean dark grids that collapse on mobile `<768px`:

- **Grid pattern:** `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px`
- **Testimonial cards** with `background: rgba(255,255,255,0.03)`, `border: 1px solid rgba(255,255,255,0.1)`, `border-radius: 20px`
- **Writing cards** with identical styling; links styled as buttons with hover effects
- **Footer** updated to `#050505` with `border-top: 1px solid rgba(255,255,255,0.1)`

### The Resume System

The old resume PDF was outdated and contained a false name ("CommunityShield"). We:

1. Created a new `resume.html` with synthesized CV data
2. Wrote `assets/css/resume.css` for print-friendly A4 styling with `@media print` rules
3. Updated `about.html` to link to the new HTML resume (with `target="_blank"`)
4. Copied the PDF file to `assets/Agene_Okoh_Resume.pdf` for backward compatibility
5. Added "NativityGuard.com" as the project name (replacing the old name)

## New Features Launched

- **Dark theme** across all sections with distinct footer aesthetic
- **Dynamic Hero section** on the homepage with proof strip and bento grid layouts
- **Bento grid** restructuring — 2-column layout (sidebar + content) that stacks on mobile
- **Admin Dashboard** for blog management (login + rich text editor)
- **New publishing workflow** via API endpoint that creates `.md` files in `blog/posts/`
- **Favicon** — SVG favicon added to fix 404 errors

## The Admin Dashboard

We also built an Admin Dashboard at `/admin/` with:

- **Login screen** (password-protected)
- **Rich text editor** with fields: Title, Date, Category, Tags, and content area
- **Publish Post** button that sends content to a serverless API function
- The API uses the GitHub API (via Personal Access Token stored in Vercel Environment Variables) to create a new `.md` file inside `blog/posts/`, which triggers an automatic Vercel rebuild

## Key Takeaways

1. **Strict workflow pays off:** The Recon → Plan → Execute pattern across multiple agents prevented the kind of context switching that leads to CSS regressions and layout breaks.

2. **Documentation is the glue:** Every change was recorded in `recon-*.md` and `plan-*.md` files, which meant we could iterate without losing track of what was changed and why.

3. **AI-assisted doesn't mean AI-autonomous:** Each agent had a specific scope and deliverables. The human (you) retained final approval on all design decisions.

4. **Portfolio as living document:** This isn't a one-time rebuild. The new Admin Dashboard and publishing workflow mean this portfolio can evolve continuously — new posts, new projects, new features — without needing to touch raw HTML/CSS for every update.

## Looking Forward

The next phases include:

- Enhancing the Admin Dashboard with richer text editing (markdown preview, image upload)
- Adding post scheduling and draft status
- Integrating with the existing CMS (Decap/Capture) if desired
- More detailed analytics on post performance
- Continuing the agentic workflow for future feature additions

---

*This post itself was written using the multi-agent workflow described herein. The struggles (Vercel caching, broken CSS grids, fighting with AI hallucinations) are real, but the structured approach made it possible to overcome them in a single day.*

*— Agene Sunday Okoh, AI-Native Full Stack Developer*