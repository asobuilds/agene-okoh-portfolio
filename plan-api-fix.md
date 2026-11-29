# Agent 2: Plan - API Fix Using GitHub REST API

## 1. Frontend: `admin/index.html` - No Changes Needed to Payload
- The `publish()` function already sends the correct payload with:
  - `action: 'publish'`
  - `password` field
  - `title`, `date`, `category`, `tags`, `content`
- **No frontend changes required** for the payload structure
- The frontend already collects all necessary data from the form fields

## 2. Backend: `api/publish.js` - Complete Rewrite

### Remove `execSync` Entirely
- No git commands on Vercel serverless
- No `child_process` import needed

### New Publish Logic Using GitHub REST API

#### Step 1: Password Authentication
```javascript
if (req.body.action === 'publish') {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'Admin password not configured' });
  }
  if (req.body.password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }
}
```

#### Step 2: GitHub API Call
```javascript
const slug = title.toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .replace(/\-$/g, '');

const githubToken = process.env.GITHUB_TOKEN;
const githubRepo = process.env.GITHUB_REPO; // e.g., "agene-okoh-portfolio"

if (!githubToken || !githubRepo) {
  return res.status(500).json({ error: 'GitHub credentials not configured' });
}

const content = markdownContent;
const encodedContent = Buffer.from(content).toString('base64');

const githubRequest = await fetch(
  `https://api.github.com/repos/${githubRepo}/contents/blog/posts/${slug}.md`,
  {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${githubToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: `Add: ${title}`,
      content: encodedContent
    })
  }
);

if (githubRequest.status === 200 || githubRequest.status === 201) {
  return res.status(200).json({ success: true, message: 'Post published successfully via GitHub API' });
} else {
  const errorBody = await githubRequest.text();
  return res.status(githubRequest.status).json({ 
    error: `GitHub API error: ${githubRequest.status}`,
    details: errorBody
  });
}
```

### Full Workflow
1. **Frontend** sends payload with `action: 'publish'` + `password` + all form data to `/api/publish`
2. **Backend** checks `req.body.password === process.env.ADMIN_PASSWORD`
3. **Backend** constructs slug from title, prepares markdown with frontmatter
4. **Backend** calls GitHub API PUT to create `.md` file in `blog/posts/`
5. **GitHub API** returns 200/201 → backend returns `{ success: true }` to frontend
6. **Vercel** triggers automatic rebuild (or `npm run build` can be run manually)

### Environment Variables Required
- `ADMIN_PASSWORD` — the admin password for authentication
- `GITHUB_TOKEN` — GitHub PAT with repo scope (for API authentication)
- `GITHUB_REPO` — repository name (e.g., `agene-okoh-portfolio`)

## Execution Order
1. Rewrite `api/publish.js` to use GitHub REST API via `fetch()`
2. Verify `admin/index.html` sends correct payload (it already does)
3. Run `npm run build` to verify