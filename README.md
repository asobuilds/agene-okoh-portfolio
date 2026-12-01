# Agene Sunday Okoh — Portfolio

AI-Native Full Stack Developer building production-grade web applications.

## Live Site
[agene-okoh-portfolio.vercel.app](https://agene-okoh-portfolio.vercel.app)

## Stack
- **Frontend:** HTML5, CSS3 (Grid, Flexbox, Animations), Vanilla JavaScript
- **Build Step:** Node.js (`scripts/build-blog.js` for markdown parsing)
- **Deployment:** Vercel
- **CMS:** Custom Admin Dashboard (`/admin`) with GitHub API integration
- **Comments:** Giscus (GitHub Discussions)

## Local Development
```bash
npm install
python3 -m http.server 8000
npm run build
```

## Structure
- `index.html` - Hero with split-background, Bento grid, metrics
- `projects.html` - Filterable project showcase with Live Demo & GitHub links
- `projects/agroshield.html` - Detailed case study for Agro-Shield
- `playground.html` - Algorithm visualizer & physics sandbox
- `resume.html` - Clean, printable resume (Ctrl+P to save as PDF)
- `blog/` - Markdown-based writing system with RSS feed
- `admin/` - Password-protected publishing dashboard
- `api/publish.js` - Serverless function for publishing/deleting blog posts via GitHub API

## Key Features
- **Admin Dashboard:** Write and publish blog posts without touching code. Uses GitHub API to commit markdown files directly to `blog/posts/`.
- **Dark/Light Mode:** Full theme toggle with CSS variables, persisted in `localStorage`.
- **Interactive Playground:** Sorting algorithm visualizer and 2D physics sandbox.
- **Responsive Design:** Optimized for mobile, tablet, and desktop.

## Environment Variables (Vercel)
| Key | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Admin dashboard login |
| `GITHUB_TOKEN` | GitHub Personal Access Token (repo scope) |
| `GITHUB_REPO` | `asobuilds/agene-okoh-portfolio` |
| `VERCEL_DEPLOY_HOOK_URL` | Instant deploy on publish |

## Deployment
```bash
# Auto-deploy via Git
git push origin main

# Manual deploy via CLI
vercel --prod
```

## Projects
- **NativityGuard** (Go, React 19, PostgreSQL) — Civic-tech safety platform
- **DevCraft Career** (React, Python) — CV builder + AI job matcher
- **Agro-Shield** (Go, PostgreSQL, Flutterwave) — Digital agriculture platform
- **LeadClear Journal** (HTML/CSS/JS) — Client landing page
- **My Creative Partner** (3D, AI) — Philosophical 3D game

## Blog
Published via the Admin Dashboard (`/admin`). Posts are stored as markdown in `blog/posts/`, built into HTML by `scripts/build-blog.js`, and deployed automatically via GitHub API + Vercel Deploy Hook.

## License
MIT
