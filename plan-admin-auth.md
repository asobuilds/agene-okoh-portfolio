# Agent 2: Plan - Admin Authentication Overhaul

## 1. Frontend: `admin/index.html` Updates

### Login Form Submission
- **Remove:** Hardcoded `const CORRECT_PASSWORD = "agene-admin-2024";`
- **Add:** POST request to `/api/publish` with JSON body `{ action: "login", password: "..." }`
- **On success (200):** 
  - Store `sessionStorage.setItem('isAdmin', 'true')`
  - Hide login form: `loginScreen.classList.add('hidden')` (or remove element)
  - Show editor: `editorScreen.classList.add('active')`
- **On failure (401):** 
  - `alert('Authentication failed. Please try again.')`
  - Keep login form visible

### HTML Form Update
- The password input and button remain, but the click handler changes
- New click handler sends fetch POST to `/api/publish`

### JavaScript Changes
```javascript
// Remove: const CORRECT_PASSWORD = "agene-admin-2024";

// New login handler
loginBtn.addEventListener('click', async () => {
  const password = document.getElementById('passwordInput').value;
  
  const response = await fetch('/api/publish', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      action: 'login',
      password: password
    })
  });
  
  const data = await response.json();
  
  if (response.ok && data.success) {
    sessionStorage.setItem('isAdmin', 'true');
    loginScreen.classList.add('hidden');
    editorScreen.classList.add('active');
    initTagButtons();
  } else {
    alert('Authentication failed. Please try again.');
  }
});
```

### Publish Post Update
When the editor submits a post, include authentication:
```javascript
document.getElementById('postForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const isAdmin = sessionStorage.getItem('isAdmin');
  
  const formData = {
    title: ...,
    date: ...,
    category: ...,
    tags: ...,
    content: ...
  };
  
  // Include auth flag if user is logged in
  if (isAdmin) {
    formData.isAdmin = true;
  }
  
  // Send to API with isAdmin flag
  const response = await fetch('/api/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  // ...
});
```

## 2. Backend: `api/publish.js` Updates

### Password Validation Logic
```javascript
// At the top of the handler, after method check
if (req.body.action === 'login') {
  const adminPassword = process.env.ADMIN_PASSWORD;
  
  if (!adminPassword) {
    return res.status(500).json({ error: 'Admin password not configured' });
  }
  
  if (req.body.password === adminPassword) {
    return res.status(200).json({ success: true });
  } else {
    return res.status(401).json({ error: 'Invalid password' });
  }
}
```

### Integration with Post Publishing
```javascript
// At the beginning of the existing handler, check authentication
if (req.body.isAdmin !== true) {
  return res.status(401).json({ error: 'Unauthorized - admin login required' });
}

// Then proceed with existing publish logic
```

## 3. Session Management
- Use `sessionStorage.setItem('isAdmin', 'true')` on successful login
- Check `sessionStorage.getItem('isAdmin')` at app startup
- `sessionStorage` is per-browser-tab, so each user gets their own session
- Note: `sessionStorage` persists across page refreshes but clears on browser close

## 4. Full Workflow
1. User navigates to `/admin/`
2. Sees login form
3. Submits password → POST to `/api/publish` with `{ action: "login", password }`
4. Backend checks `process.env.ADMIN_PASSWORD`
5. On match: `sessionStorage.setItem('isAdmin', 'true')`, hide login, show editor
6. User fills post form, clicks "Publish Post"
7. POST to `/api/publish` includes `isAdmin: true` in body
8. Backend verifies `isAdmin === true` before publishing
9. On success: Vercel rebuilds blog with new `.md` file

## Execution Steps
1. Set `ADMIN_PASSWORD` environment variable in Vercel dashboard
2. Update `admin/index.html` with new login handler
3. Update `api/publish.js` with password check and auth integration
4. Run `npm run build` to verify