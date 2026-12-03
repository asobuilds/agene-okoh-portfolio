# Recon: Build Script Path Analysis

## Output Path (line 172)
```js
const outputPath = path.join(BLOG_DIR, `${post.slug}.html`);
// BLOG_DIR = ../blog relative to scripts/
// Result: blog/rebuilding-with-agents.html  ✅ CORRECT
```

## Index Links (line 184)
```js
`<a href="${post.slug}.html" class="project-card">`
// Relative to blog/index.html → blog/rebuilding-with-agents.html  ✅ CORRECT
```

## Search Index (line 266)
```js
url: `/blog/${post.slug}`  ✅ CORRECT (absolute path with /blog/ prefix)
```

## Sitemap (line 350)
```js
url: `https://agene-okoh-portfolio.vercel.app/blog/${post.slug}`  ✅ CORRECT
```

## Feed (line 291)
```js
link = `https://agene-okoh-portfolio.vercel.app/blog/${post.slug}`  ✅ CORRECT
```

## Template (scripts/template.js line 45, 93-96)
```js
href="../assets/css/style.css"       // relative from blog/ → root/assets/  ✅
href="../projects.html"              // relative from blog/ → root/projects.html  ✅
href="../contact.html"              // relative from blog/ → root/contact.html  ✅
href="index.html"                   // relative from blog/ → blog/index.html  ✅
```

## Vercel Config
- `cleanUrls: true` — Vercel strips .html extensions, so `/blog/rebuilding-with-agents` → `blog/rebuilding-with-agents.html`
- `trailingSlash: false`
- No rewrites for root-level blog slugs

## Root Cause of 404
The file is correctly at `blog/rebuilding-with-agents.html`. The URL `/blog/rebuilding-with-agents` works (via cleanUrls). But `/rebuilding-with-agents` (root level) 404s because there's no `rebuilding-with-agents.html` at the root. No rewrite exists to map root-level slug → `/blog/<slug>`.

## Fix Needed
Add rewrites in `vercel.json` so `/rebuilding-with-agents` → `/blog/rebuilding-with-agents` and `/rebuilding-the-portfolio` → `/blog/rebuilding-the-portfolio`.
