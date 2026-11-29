# AGENTS.md — Agene Okoh Portfolio

## What this is

Static portfolio (vanilla HTML/CSS/JS, no framework, no bundler). A Node.js build step generates blog HTML from markdown. Vercel serverless functions handle the admin API.

## Commands

```bash
npm install                        # only for gray-matter + marked
npm run build                      # node scripts/build-blog.js
python3 -m http.server 8000       # local dev (or just open index.html)
vercel --prod                     # deploy
```

No tests, no lint, no CI. Visual verification only.

## Blog system (two publishing paths)

**Decap CMS** (`admin/config.yml`): writes to `blog/posts/*.md` via GitHub OAuth (`api/auth.js`). Requires `OAUTH_GITHUB_CLIENT_ID` + `OAUTH_GITHUB_CLIENT_SECRET`.

**Custom API** (`api/publish.js`): writes to `blog/posts/*.md` via GitHub REST API. Requires `GITHUB_TOKEN` + `GITHUB_REPO` + `ADMIN_PASSWORD`. The `admin/index.html` dashboard calls this.

Both create the same `blog/posts/*.md` files. The build then generates HTML. Don't confuse them.

## Build (`scripts/build-blog.js`)

Reads `blog/posts/*.md` → writes `blog/<slug>.html` for each post (including drafts).
Reads hardcoded `LEGACY_POST_FILES` list → extracts metadata only, **never overwrites** those HTML files.
Generates: `blog/index.html`, `blog/search-index.json`, `feed.xml`, `sitemap.xml`.

- New posts: add a `.md` file in `blog/posts/` with frontmatter (`title`, `date`, `category`, `tags`, `heroImage`, `draft`, `slug`, `author`, `description`). Tags can be a string or comma-separated list — the script normalizes them.
- Legacy posts: the 8 hardcoded `.html` files in `blog/` are metadata-only. If you add a new legacy post, add it to `LEGACY_POST_FILES` in `scripts/build-blog.js`.

## Known issues

- **Giscus placeholders** in `scripts/template.js`: `data-repo-id` and `data-category-id` read from `GISCUS_REPO_ID` / `GISCUS_CATEGORY_ID` env vars at build time. If unset, the comment section auto-hides via inline JS check. Set the env vars in Vercel to enable comments.
- **`escapeXml` bug** in `scripts/build-blog.js` line 316-321: replacements use literal characters on the RHS instead of HTML entities (e.g. `&` → `&amp;` instead of `&` → `&`). This means XML in `feed.xml` is not properly escaped.
- **`api/publish.js` line 82**: the `delete` block has inconsistent indentation (2 spaces vs 4). Cosmetic only but easy to miss when editing.

## Vercel env vars (all required for full functionality)

| Variable | Used by |
|---|---|
| `ADMIN_PASSWORD` | `api/publish.js` |
| `GITHUB_TOKEN` | `api/publish.js` |
| `GITHUB_REPO` | `api/publish.js` |
| `OAUTH_GITHUB_CLIENT_ID` | `api/auth.js` |
| `OAUTH_GITHUB_CLIENT_SECRET` | `api/auth.js` |
| `GISCUS_REPO_ID` | `scripts/template.js` (optional — hides comments if empty) |
| `GISCUS_CATEGORY_ID` | `scripts/template.js` (optional — hides comments if empty) |
| `VERCEL_DEPLOY_HOOK_URL` | `api/publish.js` (optional — triggers instant rebuild after publish) |

## Vercel config (`vercel.json`)

- `cleanUrls: true`, `trailingSlash: false`
- `outputDirectory: "."` (the repo root is the static output)
- Redirects: `/resume` and `/cv` → PDF; CommunityShield → NativityGuard
- **Blog post rewrites**: `/rebuilding-with-agents` → `/blog/rebuilding-with-agents`; `/rebuilding-the-portfolio` → `/blog/rebuilding-the-portfolio`
- Cache: 60s for CSS/JS, 1 year immutable for images

## Generated files (do not hand-edit)

`blog/index.html`, `blog/search-index.json`, `blog/<slug>.html` (markdown-sourced), `feed.xml`, `sitemap.xml`

## File map

```
index.html          # homepage
about.html, experience.html, projects.html, services.html, process.html, contact.html, resume.html, playground.html
blog/               # generated HTML + legacy posts + search
blog/posts/         # markdown source (Decap CMS target)
projects/           # per-project case studies
assets/css/style.css  # single stylesheet, CSS variables for theming
assets/js/script.js   # terminal, particles, TOC, form handling
admin/              # Decap CMS + custom dashboard
api/auth.js         # GitHub OAuth for Decap CMS
api/publish.js      # custom publish/delete via GitHub REST API
scripts/build-blog.js + template.js   # blog build
vercel.json         # deployment config
health-check.ps1    # pre-deploy validation (Windows/PowerShell)
```

## Mobile hero fix (recent)

On screens `max-width: 768px`, the `.hero` background was cutting off the subject's face and text was overlapping the image. Fixed by:

- `.hero { background-position: 85% center; background-attachment: scroll; min-height: 100vh; padding-top: 120px; }`
- `.hero-content { max-width: 100%; padding: 0 20px; padding-top: 0; }`
- `.hero h1 { font-size: clamp(1.8rem, 8vw, 3rem); }`
- `.hero-sub { font-size: 1rem; }`
- `.hero-buttons { flex-direction: column; align-items: stretch; gap: 12px; }`
- `body { overflow-x: hidden; }` (already set, prevents horizontal scroll)
- All grids (Bento, Projects, Testimonials) collapse to `grid-template-columns: 1fr` at 768px

## CSS theme system

- `[data-theme="dark"]` (default): `--bg: #0a0a0f`, `--bg-alt: rgba(255,255,255,0.02)`, `--bg-card: rgba(255,255,255,0.03)`, `--bg-elevated: rgba(255,255,255,0.06)`, `--text: #e4e4e7`, `--text-muted: #71717a`, `--accent: #2563eb`, `--border: rgba(255,255,255,0.08)`
- `[data-theme="light"]`: `--bg: #ffffff`, `--bg-alt: rgba(255,255,255,0.02)`, `--bg-card: rgba(255,255,255,0.03)`, `--bg-elevated: rgba(255,255,255,0.06)`, `--text: #111111`, `--text-muted: #666666`, `--accent: #2563eb`, `--border: rgba(0,0,0,0.1)`
- All components use `var(--variable)` — adding `[data-theme="light"]` to `<html>` switches to light mode. Theme persists in `localStorage` under key `theme`.