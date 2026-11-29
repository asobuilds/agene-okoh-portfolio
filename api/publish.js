export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Robust JSON body parsing
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  const { action, password, title, date, category, tags, content, slug } = body;

  // Verify admin password
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD environment variable is missing in Vercel.' });
  }
  if (password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  // Handle login
  if (action === 'login') {
    return res.status(200).json({ success: true });
  }

  // Handle publish
  if (action === 'publish') {
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO environment variables are missing in Vercel.' });
    }

    const postSlug = title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const formattedDate = date || new Date().toISOString().split('T')[0];
    const markdown = `---\ntitle: "${title}"\ndate: "${formattedDate}"\ncategory: "${category || 'Writing'}"\ntags: "${tags || ''}"\n---\n\n${content}`;
    const base64Content = Buffer.from(markdown).toString('base64');
    const filePath = `blog/posts/${postSlug}.md`;

    try {
      const ghResponse = await fetch(
        `https://api.github.com/repos/${repo}/contents/${filePath}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'Vercel-Admin-Dashboard',
          },
          body: JSON.stringify({
            message: `feat: add new blog post "${title}"`,
            content: base64Content,
            branch: 'main',
          }),
        }
      );

      const ghData = await ghResponse.json();

      if (!ghResponse.ok) {
        return res.status(ghResponse.status).json({
          error: ghData.message || 'Failed to create file on GitHub',
        });
      }

      // Trigger instant Vercel rebuild via Deploy Hook
      const deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
      let deployStatus = 'skipped (no VERCEL_DEPLOY_HOOK_URL set)';
      if (deployHookUrl) {
        try {
          const hookRes = await fetch(deployHookUrl, { method: 'POST' });
          deployStatus = hookRes.ok ? 'triggered' : `failed (${hookRes.status})`;
        } catch (e) {
          deployStatus = `error: ${e.message}`;
        }
      }
      console.log(`[publish] Deploy hook: ${deployStatus}`);

      return res.status(200).json({ success: true, message: `Post published successfully! Vercel deploy: ${deployStatus}.` });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Handle list
  if (action === 'list') {
    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO environment variables are missing in Vercel.' });
    }

    try {
      const ghResponse = await fetch(
        `https://api.github.com/repos/${repo}/contents/blog/posts`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'Vercel-Admin-Dashboard',
          },
        }
      );

      if (!ghResponse.ok) {
        const errData = await ghResponse.json();
        return res.status(ghResponse.status).json({
          error: errData.message || 'Failed to list blog posts',
        });
      }

      const files = await ghResponse.json();
      const names = files
        .filter(f => f.type === 'file' && f.name.endsWith('.md'))
        .map(f => f.name);

      return res.status(200).json({ success: true, posts: names });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Handle delete
  if (action === 'delete') {
    if (!slug) {
      return res.status(400).json({ error: 'Slug is required' });
    }

    // Sanitize slug: strip .md extension if present, trim whitespace
    const cleanSlug = slug.replace(/\.md$/, '').trim();
    if (!cleanSlug) {
      return res.status(400).json({ error: 'Slug is empty after sanitization' });
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO environment variables are missing in Vercel.' });
    }

    const filePath = `blog/posts/${cleanSlug}.md`;

    try {
      // Step 1: Fetch the file's SHA
      const getResponse = await fetch(
        `https://api.github.com/repos/${repo}/contents/${filePath}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'Vercel-Admin-Dashboard',
          },
        }
      );

      if (getResponse.status === 404) {
        return res.status(404).json({
          error: `File not found on GitHub: ${filePath}. Check the slug.`,
        });
      }
      if (!getResponse.ok) {
        const errData = await getResponse.json();
        return res.status(getResponse.status).json({ error: errData.message || 'Failed to fetch file SHA' });
      }

      const getData = await getResponse.json();
      const sha = getData.sha;

      // Step 2: Delete the file
      const deleteResponse = await fetch(
        `https://api.github.com/repos/${repo}/contents/${filePath}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'Vercel-Admin-Dashboard',
          },
          body: JSON.stringify({
            message: `delete: remove blog post "${cleanSlug}"`,
            sha: sha,
            branch: 'main',
          }),
        }
      );

      if (!deleteResponse.ok) {
        const errData = await deleteResponse.json();
        return res.status(deleteResponse.status).json({
          error: errData.message || 'Failed to delete post on GitHub',
        });
      }

      // Trigger instant Vercel rebuild via Deploy Hook
      const deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
      let deployStatus = 'skipped (no VERCEL_DEPLOY_HOOK_URL set)';
      if (deployHookUrl) {
        try {
          const hookRes = await fetch(deployHookUrl, { method: 'POST' });
          deployStatus = hookRes.ok ? 'triggered' : `failed (${hookRes.status})`;
        } catch (e) {
          deployStatus = `error: ${e.message}`;
        }
      }
      console.log(`[delete] Deploy hook: ${deployStatus}`);

      return res.status(200).json({ success: true, message: `Post deleted successfully! Vercel deploy: ${deployStatus}.` });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  return res.status(400).json({ error: 'Invalid or missing action' });
}
