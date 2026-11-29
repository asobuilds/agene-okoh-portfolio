// Helper to safely parse the request body on Vercel
function parseBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body; // Vercel already parsed it
  }
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return {}; }
  }
  return {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 1. Parse the body safely
  const body = parseBody(req);
  const { action, password, title, date, category, tags, content } = body;

  // 2. Check Admin Password
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD missing in Vercel' });
  }
  if (password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  // 3. Handle Login
  if (action === 'login') {
    return res.status(200).json({ success: true });
  }

  // 4. Handle Publishing
  if (action === 'publish') {
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO missing in Vercel' });
    }

    // Create slug and Markdown
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const formattedDate = date || new Date().toISOString().split('T')[0];
    const markdown = `---\ntitle: "${title}"\ndate: "${formattedDate}"\ncategory: "${category || 'Writing'}"\ntags: "${tags || ''}"\n---\n\n${content}`;
    const base64Content = Buffer.from(markdown).toString('base64');
    const filePath = `blog/posts/${slug}.md`;

    try {
      const ghResponse = await fetch(`https://api.github.com/repos/${repo}/contents/${filePath}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Vercel-Admin-Dashboard'
        },
        body: JSON.stringify({
          message: `feat: add new blog post "${title}"`,
          content: base64Content,
          branch: 'main'
        })
      });

      const ghData = await ghResponse.json();

      if (!ghResponse.ok) {
        return res.status(ghResponse.status).json({ error: ghData.message || 'GitHub API error' });
      }

      return res.status(200).json({ success: true, message: 'Published successfully!' });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

if (action === 'delete') {
    const slug = req.body.slug;
    if (!slug) {
      return res.status(400).json({ error: 'Slug is required' });
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO missing in Vercel' });
    }

    try {
      // Step 1: Fetch the file's SHA
      const getResponse = await fetch(`https://api.github.com/repos/${repo}/contents/blog/posts/${slug}.md`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Vercel-Admin-Dashboard'
        }
      });

      if (!getResponse.ok) {
        return res.status(404).json({ error: 'Post not found' });
      }

      const getData = await getResponse.json();
      const sha = getData.sha;

      // Step 2: Delete the file
      const deleteResponse = await fetch(`https://api.github.com/repos/${repo}/contents/blog/posts/${slug}.md`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Vercel-Admin-Dashboard'
        },
        body: JSON.stringify({
          message: `delete: remove blog post "${slug}"`,
          sha: sha
        })
      });

      if (!deleteResponse.ok) {
        return res.status(deleteResponse.status).json({ error: 'Failed to delete post on GitHub' });
      }

      return res.status(200).json({ success: true, message: 'Post deleted successfully!' });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}