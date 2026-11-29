export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Handle login action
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
    
    // Handle publish action using GitHub REST API
    if (req.body.action === 'publish') {
      // Authenticate with admin password
      const adminPassword = process.env.ADMIN_PASSWORD;
      if (!adminPassword) {
        return res.status(500).json({ error: 'Admin password not configured' });
      }
      if (req.body.password !== adminPassword) {
        return res.status(401).json({ error: 'Invalid password' });
      }
      
      // Validate required fields
      const { title, date, category, tags, content } = req.body;
      if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
      }
      
      // Format the date properly
      const formattedDate = date ? new Date(date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      
      // Generate a slug from the title
      const slug = title.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/\-$/g, '');
      
      // Create the markdown content with frontmatter
      const metadata = {
        title: title,
        date: formattedDate,
        category: category || 'Writing',
        tags: tags || ''
      };
      
      const frontMatter = Object.entries(metadata)
        .filter(([key, value]) => value !== '')
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
      
      const markdownContent = `---\n${frontMatter}\n---\n${content}`;
      
      // Get GitHub configuration from environment variables
      const githubToken = process.env.GITHUB_TOKEN;
      const githubRepo = process.env.GITHUB_REPO;
      
      if (!githubToken || !githubRepo) {
        return res.status(500).json({ error: 'GitHub credentials not configured. Set GITHUB_TOKEN and GITHUB_REPO env vars.' });
      }
      
      // Prepare the GitHub API request
      const content_b64 = Buffer.from(markdownContent).toString('base64');
      
      const githubResponse = await fetch(
        `https://api.github.com/repos/${githubRepo}/contents/blog/posts/${slug}.md`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${githubToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `Add: ${title}`,
            content: content_b64
          })
        }
      );
      
      // Handle GitHub API response
      if (githubRequest.status === 200 || githubRequest.status === 201) {
        return res.status(200).json({ success: true, message: 'Post published successfully via GitHub API' });
      } else {
        const errorBody = await githubRequest.text();
        return res.status(githubRequest.status).json({ 
          error: `GitHub API error: ${githubRequest.status}`,
          details: errorBody
        });
      }
    }
    
    // Default error response
    return res.status(400).json({ error: 'Unknown action or missing required fields' });
  } catch (error) {
    console.error('Publish error:', error);
    return res.status(500).json({ error: error.message });
  }
}