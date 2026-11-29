# Agent 1: Recon - API Fix Analysis

## Current `api/publish.js` Issues
- **Uses `execSync`** to run git commands (`git add`, `git commit`, `git push`)
- **Vercel-incompatible**: Serverless functions are read-only; `execSync` will fail on Vercel
- **Fallback is inadequate**: Just returns an error message without actually publishing
- **Checks `req.body.isAdmin`**: But the frontend sends `action: 'publish'` with `password` field
- **Authentication flow**: Has a login handler that checks `req.body.password === process.env.ADMIN_PASSWORD`, but the publish logic checks `req.body.isAdmin !== true` instead

## Current `admin/index.html` Payload
The `publish()` function sends this JSON payload to `/api/publish`:
```json
{
  "action": "publish",
  "password": "user-entered-password",
  "title": "post title",
  "date": "2026-01-29",
  "category": "Category name",
  "tags": "tag1, tag2",
  "content": "markdown content"
}
```

## Required Changes
### Frontend (`admin/index.html`)
- The payload already includes `password` field - **keep it as-is**
- The `publish()` function sends `action: 'publish'` - backend needs to handle this

### Backend (`api/publish.js`)
- **Remove** all `execSync` git commands
- **Use GitHub REST API** `fetch()` to create the markdown file
- **Authentication**: Check `req.body.password === process.env.ADMIN_PASSWORD`
- **GitHub API endpoint**: `PUT https://api.github.com/repos/${GITHUB_REPO}/contents/blog/posts/${slug}.md`
- **Headers**: `Authorization: Bearer ${process.env.GITHUB_TOKEN}`, `Content-Type: application/json`
- **Payload**: Base64-encoded markdown content + commit message
- **Success**: Return `{ success: true }` if GitHub returns 200/201
- **Failure**: Return appropriate error response