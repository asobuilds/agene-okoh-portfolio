---
title: "Rebuilding My Portfolio with AI Agents: The Full Story"
date: "2026-11-29"
category: "Engineering"
tags: "AI, OpenCode, Workflow, React, Go, Vercel"
---

# Rebuilding My Portfolio with AI Agents: The Full Story

## The Old Portfolio Was Dead on Arrival

I had been running the same portfolio since 2024 — a single-page, light-themed site with a hero section, a project grid, and a blog that was essentially an afterthought. The code was a mess of inline styles, hardcoded color values, and no design system. The blog posts were hand-rolled HTML files with no build pipeline, no search, and no RSS feed. Deploying a new post meant manually writing an HTML file, pushing it to GitHub, and hoping Vercel picked it up.

The real problem wasn't just the code. It was the *process*. Every time I wanted to update the site — fix a broken link, add a project, tweak the hero section — I had to open the repo, dig through 800-line HTML files, and hope I didn't break something. The site had no separation between content and presentation. The blog was embedded in the page structure, not generated from source.

I knew I wanted to rebuild it. What I didn't know was that I would spend an entire day doing it with AI agents and come out the other side with a site that's faster, more maintainable, and significantly more powerful than the one I started with.

## The Multi-Agentic Workflow: Recon → Plan → Execute

The core methodology I used was a three-agent pattern that I've since formalized as **Recon → Plan → Execute**. Each agent has a single, narrow responsibility:

**Agent 1 — Recon.** This agent reads the codebase. It inspects the files, maps out the structure, and writes a reconnaissance report to a markdown file. It doesn't make changes. It doesn't form opinions. It just documents what exists. The output is something like `recon-admin-layout.md` — a precise map of the current state.

**Agent 2 — Plan.** This agent reads the recon report and produces a plan. The plan is specific: which lines to change, what CSS to add, what HTML structure to use. It's the bridge between "here's what's broken" and "here's how to fix it." The output is a `plan-*.md` file that Agent 3 can follow without ambiguity.

**Agent 3 — Execute.** This agent reads the plan and implements it. It makes the actual file changes, runs the build, and verifies the output. If something fails, it goes back to Plan, not back to Recon.

The key insight is that no single agent has to hold the entire system in context. Agent 1 sees the whole codebase but only writes a report. Agent 2 sees the report but only writes a plan. Agent 3 sees the plan and makes the edits. Each agent's context window stays small, which means the AI doesn't hallucinate or contradict itself.

## The Struggles: Vercel Caching, Broken Grids, and GitHub API 404s

The day was not smooth. Here's what actually went wrong:

### Vercel Caching ate my CSS changes

I rebuilt the entire design system — new CSS variables, a dark theme, a bento grid for the hero section, a proof strip with metrics. I pushed the changes, Vercel deployed, and nothing changed. The site still showed the old light theme.

The culprit was Vercel's aggressive caching of static assets. The `vercel.json` had `Cache-Control: public, max-age=31536000, immutable` set for all images, but the CSS was also being cached at the edge. I had to add specific cache headers for CSS and JS files with a shorter TTL, and force a hard refresh on the browser.

The lesson: when you're iterating on CSS in a Vercel static site, you need to either bust the cache with a query parameter or deploy to a preview URL instead of production. I ended up using `vercel --pre` for most of my CSS iterations and only deploying to production once things looked right.

### The CSS grid kept breaking

The bento grid on the homepage — a 2-column layout with a hero on the left and a proof strip on the right — kept collapsing on mobile. The `grid-template-columns: 1fr 1fr` was fine on desktop, but on screens narrower than 768px, the two columns were squishing the content into unreadable strips.

The fix was a simple media query, but the AI agent kept missing it because the recon report didn't mention responsive behavior. I had to add a note to the plan explicitly saying "add a media query for max-width: 768px that sets grid-template-columns to 1fr." The agents are only as good as the information you give them.

### GitHub API 404s on the Admin Panel

The admin dashboard's delete feature kept returning 404s. The API was calling `GET https://api.github.com/repos/${repo}/contents/blog/posts/${slug}.md` but the GitHub API was returning 404 even for files that existed.

The root cause was that the `GITHUB_REPO` environment variable in Vercel was set to the full `owner/repo` format, but the code was also prepending the owner. So the URL was becoming `https://api.github.com/repos/owner/owner/repo/contents/...` instead of `https://api.github.com/repos/owner/repo/contents/...`.

A one-line fix, but it took two hours to find because the GitHub API error message was unhelpful.

### The build script couldn't parse the API's frontmatter

The Admin API writes blog posts with `tags: "AI, OpenCode, Workflow"` — a comma-separated string. The build script expected `tags: [AI, OpenCode, Workflow]` — a YAML array. When the build tried to call `post.tags.map()`, it crashed because strings don't have a `.map()` method.

The fix was to normalize tags in the build script: if `frontmatter.tags` is a string, split it by comma and trim each element. This is the kind of defensive coding that should have been there from the start.

## What the Site Looks Like Now

The rebuilt portfolio is a fundamentally different beast from the original:

**Design system.** A single CSS file with custom properties for all colors, spacing, and typography. The dark theme (`#0a0a0f` background, `#111` cards, `#333` borders) is consistent across every page. No more scattered inline styles.

**The hero section.** A dynamic bento grid that loads metrics (projects shipped, years of experience, uptime) with a staggered fade-in animation. The proof strip below it shows key credentials without requiring the user to scroll to the "About" section.

**The blog pipeline.** Markdown files in `blog/posts/` are processed by a Node.js build script using `gray-matter` for frontmatter and `marked` for markdown-to-HTML conversion. The build generates per-post HTML files, a blog index page, an RSS feed, a sitemap, and a search index. The legacy HTML posts are read-only — the build extracts metadata from them but never overwrites them.

**The admin dashboard.** A two-column layout with a "Create Post" form on the left and a "Manage Posts" panel on the right. The right panel has a delete section, a post list that refreshes from GitHub, and clickable filenames that auto-fill the delete slug input. The whole thing is protected by a password that's checked against a Vercel environment variable.

**The GitHub integration.** The admin API uses the GitHub REST API to create and delete `.md` files in the `blog/posts/` directory. When a file is created or deleted, Vercel's build pipeline picks up the change on the next deployment. This means the entire publishing workflow is: write in the browser → push to GitHub → Vercel rebuilds → live site updates. No git client required.

## The Lessons That Stuck

**The recon step is non-negotiable.** Every time I skipped the recon agent and went straight to "fix the CSS," I made changes that were based on assumptions rather than facts. The recon report — even if it's just "here's the current CSS for `.hero-grid` and here's the current HTML structure" — saves hours of guessing.

**Keep the context small.** The three-agent pattern works because each agent's job is narrow. If I had asked a single agent to "rebuild the entire portfolio," it would have produced a mess. The specificity of each agent's task is what keeps the output coherent.

**Test the build pipeline before the UI.** I spent too long iterating on the admin dashboard's look and feel before I verified that the GitHub API calls actually worked. The dashboard looked great but was completely non-functional until I fixed the `GITHUB_REPO` env var. Test the data flow first, then the presentation.

**The portfolio is a product, not a showcase.** The old site was a static display of "here are my projects." The new site is a working system with a content pipeline, a search index, an RSS feed, and an admin panel. It's a small product that I maintain, which means I'm constantly touching it, which means it gets better over time.

## What's Next

The immediate next steps are:

1. **Set up the Giscus comment section** — the placeholders in `template.js` still have `YOUR_REPO_ID` and `YOUR_CATEGORY_ID` that need to be filled in with actual GitHub IDs.
2. **Add a dark mode toggle** — the site is currently dark-only. A light/dark toggle would round out the design system.
3. **Automate the Vercel build** — right now, publishing a post requires a manual `vercel --prod` or waiting for the Git integration to trigger. I want to wire up a webhook so the GitHub API call triggers an immediate Vercel deploy.
4. **Add analytics** — Vercel Analytics is installed but not configured. I want to see which posts get read and which projects get clicked.

The full codebase is open source. The blog build script, the admin API, and the CSS design system are all in the repo. If you're building a similar setup — a static site with a headless CMS layer on top of GitHub — the pattern is: markdown in `blog/posts/`, a Node.js build script, Vercel serverless functions for the admin API, and GitHub as the content database. It's not as clean as a real CMS, but it's fast, free, and I don't have to maintain a database.
