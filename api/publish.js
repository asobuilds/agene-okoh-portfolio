import { execSync } from 'child_process';

// Important: This function uses a simplified approach.
// In production, you'd use the GitHub API directly with a PAT.
// Vercel serverless functions have limitations with git operations.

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
    
    // Verify admin authentication for post publishing
    if (req.body.isAdmin !== true) {
      return res.status(401).json({ error: 'Unauthorized - admin login required' });
    }
    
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

    // Create the markdown content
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

    // Use npx gh to commit the file via GitHub CLI
    // This requires GITHUB_TOKEN to be set as a Vercel environment variable
    try {
      execSync(`npx gh blog/posts/${slug}.md --dir . --message "Add: ${title}" --file <<'MARKDOWN'\n${markdownContent}\nMARKDOWN`, { stdio: 'ignore' });
      return res.status(200).json({ success: true, message: 'Post published successfully via GitHub CLI' });
    } catch (ghError) {
      // Fallback: If gh isn't available, write a note
      console.error('GitHub CLI failed:', ghError.message);
      return res.status(200).json({ 
        success: false, 
        message: 'Post content generated but GitHub push requires CLI setup',
        markdown: markdownContent
      });
    }
  } catch (error) {
    console.error('Publish error:', error);
    return res.status(500).json({ error: error.message });
  }
}