# AGENTS.md — Agene Okoh Portfolio

## What this is

Static portfolio (vanilla HTML/CSS/JS, no framework, no bundler). A Node.js build step generates blog HTML from markdown. Vercel serverless functions handle the admin API.

## Commands

```bash
npm install                        # only for gray-matter + marked
npm run build                     # node scripts/build-blog.js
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

- New posts: add a `.md` file in `blog/posts/` with frontmatter (`title`, `date`, `category`, `tags`, `heroImage`, `draft`, `slug`, `author`, `description`).
- Legacy posts: the 8 hardcoded `.html` files in `blog/` are metadata-only. If you add a new legacy post, add it to `LEGACY_POST_FILES` in `scripts/build-blog.js`.

## Known issues

- **Giscus placeholders** in `scripts/template.js` line 78-80: `data-repo-id="YOUR_REPO_ID"` and `data-category-id="YOUR_CATEGORY_ID"` are not filled in. Comments will not render until these are set.
- **`escapeXml` bug** in `scripts/build-blog.js` line 316-321: replacements use literal characters on the RHS instead of HTML entities (e.g. `&` → `&` instead of `&` → `&amp;`). This means XML in `feed.xml` is not properly escaped.
- **`api/publish.js` line 82**: the `delete` block has inconsistent indentation (2 spaces vs 4). Cosmetic only but easy to miss when editing.

## Vercel env vars (all required for full functionality)

| Variable | Used by |
|---|---|
| `ADMIN_PASSWORD` | `api/publish.js` |
| `GITHUB_TOKEN` | `api/publish.js` |
| `GITHUB_REPO` | `api/publish.js` |
| `OAUTH_GITHUB_CLIENT_ID` | `api/auth.js` |
| `OAUTH_GITHUB_CLIENT_SECRET` | `api/auth.js` |

## Vercel config (`vercel.json`)

- `cleanUrls: true`, `trailingSlash: false`
- `outputDirectory: "."` (the repo root is the static output)
- Redirects: `/resume` and `/cv` → PDF; CommunityShield → NativityGuard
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
