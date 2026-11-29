import { execSync } from 'child_process';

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

    // Use GitHub CLI to create the markdown file in blog/posts/
    // Requires GITHUB_TOKEN env var with repo scope and the repo name
    try {
      // Determine the relative path - blog posts go in blog/posts/
      const blogPostsDir = 'blog/posts';
      const filePath = `${blogPostsDir}/${slug}.md`;
      
      // Use git to add and commit the new file
      // First, check if the file already exists
      try {
        execSync(`test -f ${filePath} && echo "exists" || echo "not found"`, { stdio: 'ignore' });
      } catch {
        // File doesn't exist, that's fine
      }
      
      // Stage the new file
      execSync(`git -C . add ${filePath}`, { stdio: 'ignore' });
      
      // Commit the file
      execSync(`git -C . commit -m "Add: ${title}"`, { stdio: 'ignore' });
      
      // Push to main branch
      execSync(`git -C . push origin main`, { stdio: 'ignore' });
      
      return res.status(200).json({ success: true, message: 'Post published successfully via GitHub' });
    } catch (ghError) {
      // Fallback: If gh/git isn't available, we'll just validate and return the markdown
      console.error('Git operations failed:', ghError.message);
      return res.status(200).json({ 
        success: false, 
        message: 'Post content generated but git push requires CLI setup',
        markdown: markdownContent
      });
    }
  } catch (error) {
    console.error('Publish error:', error);
    return res.status(500).json({ error: error.message });
  }
}