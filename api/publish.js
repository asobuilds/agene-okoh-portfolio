export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { action, password, title, date, category, tags, content } = req.body;

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD environment variable is missing in Vercel.' });
  }
  if (password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  if (action === 'login') {
    return res.status(200).json({ success: true });
  }

  if (action === 'publish') {
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO;

    if (!token || !repo) {
      return res.status(500).json({ error: 'GITHUB_TOKEN or GITHUB_REPO environment variables are missing in Vercel.' });
    }

    const slug = title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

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
        return res.status(ghResponse.status).json({ error: ghData.message || 'Failed to create file on GitHub' });
      }

      return res.status(200).json({ success: true, message: 'Post published successfully!' });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  return res.status(400).json({ error: 'Invalid action' });
}