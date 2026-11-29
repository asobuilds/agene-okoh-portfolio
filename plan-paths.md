# Plan: Fix Blog Post 404s

## Findings
- Build script correctly writes to `blog/<slug>.html` ✅
- Blog index links use relative `<slug>.html` (resolves correctly from `blog/`) ✅
- Search index, sitemap, feed all use `/blog/<slug>` ✅
- **Root cause:** No Vercel rewrite exists to map root-level `/rebuilding-with-agents` → `/blog/rebuilding-with-agents`

## Changes

### 1. `vercel.json` — Add rewrites for blog slugs
Add a `rewrites` section that maps root-level blog slugs to the `/blog/` path. Use specific rewrites for known slugs to avoid catching non-blog routes.

```json
"rewrites": [
  { "source": "/rebuilding-with-agents", "destination": "/blog/rebuilding-with-agents" },
  { "source": "/rebuilding-the-portfolio", "destination": "/blog/rebuilding-the-portfolio" }
]
```

Note: `rewrites` differ from `redirects` — rewrites serve the content without changing the URL in the browser. This means `/rebuilding-with-agents` will serve the blog post but the browser still shows `/rebuilding-with-agents`.

### 2. No changes needed to build script
The build script is already correct. Files go to `blog/`, links are relative.

### 3. Future posts
Posts created via the admin panel will also need rewrites. The admin panel could be updated to generate a `vercel.json` patch, but for now the user can add rewrites manually or just use the `/blog/<slug>` URL.
