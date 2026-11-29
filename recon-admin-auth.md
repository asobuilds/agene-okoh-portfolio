# Agent 1: Recon - Admin Auth Implementation

## Current Login Implementation (`admin/index.html`)

### JavaScript Password Validation
- **Location:** `<script>` tag near the end of `admin/index.html`
- **Current approach:** Hardcoded password check
  ```javascript
  const CORRECT_PASSWORD = "agene-admin-2024";
  
  loginBtn.addEventListener('click', () => {
    const password = document.getElementById('passwordInput').value;
    if (password === CORRECT_PASSWORD) {
      // ... show editor screen
    } else {
      alert('Incorrect password. Please try again.');
    }
  });
  ```

### Issues Identified
1. **Hardcoded password** — `CORRECT_PASSWORD = "agene-admin-2024"` is embedded in the frontend JavaScript
2. **No environment variable usage** — password is not checked against `process.env.ADMIN_PASSWORD`
3. **No API authentication** — the login doesn't call any backend endpoint; it's purely client-side
4. **No session management** — no `sessionStorage` flag set after login
5. **No POST request to `/api/publish`** for login — the login form currently only does client-side comparison

### Current Form Structure
- Input: `<input type="password" id="passwordInput" class="form-control" placeholder="Enter admin password" />`
- Button: `<button class="btn-primary" id="loginBtn">Login</button>`
- Screens: `.login-screen` (hidden via `.hidden` class) and `.editor-screen` (`.admin-section.active`)

### API Function (`api/publish.js`)
- Currently handles: blog post publishing via GitHub CLI
- Method check: `if (req.method !== 'POST') { return res.status(405).json({ error: 'Method not allowed' }); }`
- No authentication logic exists yet
- No password checking against env variables

## Plan Requirements (for Agent 2 & 3)

### Frontend (`admin/index.html`)
1. Remove hardcoded `CORRECT_PASSWORD` constant
2. When user submits password, send POST request to `/api/publish` with `{ action: "login", password: "..." }`
3. On success: store `isAdmin = true` in `sessionStorage`, hide login form, show editor
4. On failure: return 401 error, show alert
5. When publishing a post, include `isAdmin` flag in the request to verify authentication

### Backend (`api/publish.js`)
1. Add logic to check incoming password against `process.env.ADMIN_PASSWORD`
2. If password matches: return `{ success: true }`
3. If password doesn't match: return 401 error
4. Update post publishing to verify `isAdmin` flag in request body

## Execution Order
1. Agent 1 already wrote `recon-admin-auth.md`
2. Agent 2 creates `plan-admin-auth.md` with the plan
3. Agent 3 implements changes in `admin/index.html` and `api/publish.js`
4. Run `npm run build` to verify